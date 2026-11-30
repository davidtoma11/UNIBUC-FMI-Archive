import { topicGuides } from "./questionFactory.js";

export function buildTutorContext({ session, question, selected }) {
  const currentChat = session.chats[question.id] || [];
  const answeredQuestions = session.questions
    .slice(0, session.current + 1)
    .filter((item) => session.answers[item.id])
    .map((item) => ({
      id: item.id,
      discipline: item.discipline,
      topic: item.topic,
      difficulty: item.difficulty,
      prompt: item.prompt,
      selected: session.answers[item.id],
      answer: item.answer,
      correct: session.answers[item.id] === item.answer,
    }));

  return {
    currentQuestion: question,
    selected,
    currentChat,
    answeredQuestions,
  };
}

export function buildAiRequestPayload(context, userMessage) {
  const question = context.currentQuestion;
  return {
    task: "exam_tutor_followup",
    language: "ro",
    userMessage,
    currentQuestion: {
      discipline: question.discipline,
      topic: question.topic,
      difficulty: question.difficulty,
      prompt: question.prompt,
      options: question.options,
      correctAnswer: question.answer,
      explanation: question.explanation,
      steps: question.steps,
      traps: question.wrong,
    },
    studentState: {
      selected: context.selected,
      currentChat: context.currentChat,
      recentAnsweredQuestions: context.answeredQuestions.slice(-6),
    },
    responseContract: {
      style: "concret, scurt, cu referire la intrebarea curenta",
      mustUseQuestionContext: true,
      avoidGenericMotivation: true,
    },
  };
}

function localTutorReply({ session, question, selected, text }) {
  const context = buildTutorContext({ session, question, selected });
  const lower = text.toLowerCase();
  const guide = topicGuides[question.topic] || {};
  const optionMatch = lower.match(/\b([abcd])\b/);
  const correctText = question.options.find(([key]) => key === question.answer)?.[1] || question.answer;
  const lastCoachMessage = [...context.currentChat].reverse().find((item) => item.role === "coach")?.text;

  if (lower.includes("payload") || lower.includes("ai request")) {
    return JSON.stringify(buildAiRequestPayload(context, text), null, 2);
  }

  if ((lower.includes("de ce") || lower.includes("dc")) && !optionMatch && lastCoachMessage) {
    return `Ma leg de raspunsul anterior: ${lastCoachMessage} In intrebarea curenta, cheia ramane ${question.answer} (${correctText}).`;
  }

  if (lower.includes("private")) {
    return "Daca `x` era `private`, atunci `x` putea fi accesat direct doar din interiorul clasei in care este declarat. Din alta clasa nu ai voie sa scrii direct `obiect.x`; ai nevoie de o metoda publica, de exemplu getter/setter, daca acea clasa o ofera.";
  }

  if (lower.includes("protected")) {
    return "`protected` inseamna acces direct in aceeasi clasa, in clase derivate si, in Java, in acelasi pachet. Este mai permisiv decat `private`, dar nu este acces public peste tot.";
  }

  if (lower.includes("public")) {
    return "`public` inseamna ca membrul poate fi accesat din exterior, respectand in continuare existenta obiectului/clasei si regulile de instantiere. Nu il face automat `static` si nu schimba tipul membrului.";
  }

  if (optionMatch) {
    const key = optionMatch[1].toUpperCase();
    const optionText = question.options.find(([itemKey]) => itemKey === key)?.[1] || "";
    if (key === question.answer) {
      return `Varianta ${key} este corecta: ${optionText}. Motivul concret: ${question.explanation}`;
    }
    return `Varianta ${key} nu e buna: ${optionText}. ${question.wrong?.[key] || "Nu respecta regula ceruta in enunt."}`;
  }

  if (lower.includes("pas") || lower.includes("rezolv")) {
    return `Pas cu pas: ${question.steps.map((step, index) => `${index + 1}) ${step}`).join(" ")}`;
  }

  if (lower.includes("formul") || lower.includes("calcul")) {
    return question.code
      ? `Calculul se face pe enuntul acesta: ${question.code.replace(/\n/g, " / ")}. Concluzia este ${question.answer}: ${correctText}.`
      : `Formula/regula aplicata aici: ${question.keyRule || guide.rule}. De aceea alegem ${question.answer}: ${correctText}.`;
  }

  if (lower.includes("regul") || lower.includes("general") || lower.includes("teorie")) {
    return `Regula pentru ${question.topic}: ${question.keyRule || guide.rule || question.explanation}`;
  }

  if (lower.includes("capcan") || lower.includes("gres")) {
    const traps = question.options
      .filter(([key]) => key !== question.answer)
      .map(([key, optionText]) => `${key}: ${optionText} -> ${question.wrong?.[key]}`)
      .join(" ");
    return `Capcanele sunt: ${traps}`;
  }

  if (lower.includes("simpl")) {
    return `Pe scurt: raspunsul este ${question.answer} (${correctText}) pentru ca ${question.explanation}`;
  }

  if (lower.includes("cum continuam") || lower.includes("ce urmeaza")) {
    const missedInTopic = context.answeredQuestions.filter((item) => item.topic === question.topic && !item.correct).length;
    if (missedInTopic > 0) {
      return `As continua cu inca 2-3 intrebari pe ${question.topic}, la nivel usor/mediu, pentru ca ai deja ${missedInTopic} raspuns gresit aici.`;
    }
    return `As urca dificultatea pe ${question.topic}; regula pare stabila pentru tine in acest moment.`;
  }

  if (selected && selected !== question.answer) {
    const selectedText = question.options.find(([key]) => key === selected)?.[1] || selected;
    return `Ai ales ${selected} (${selectedText}), dar raspunsul corect este ${question.answer} (${correctText}). Diferenta exacta: ${question.wrong?.[selected] || question.explanation}`;
  }

  return `Ideea-cheie: ${question.keyRule || guide.rule}. In intrebarea aceasta, asta duce la ${question.answer}: ${correctText}.`;
}

export async function getTutorReply({ session, question, selected, text }) {
  const context = buildTutorContext({ session, question, selected });
  const payload = buildAiRequestPayload(context, text);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 28000);

  try {
    const response = await fetch("/api/ai-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "AI request failed");
    }
    return data.text;
  } catch (error) {
    if (error.name === "AbortError") {
      return `${localTutorReply({ session, question, selected, text })} (raspuns local; AI-ul a depasit timpul de raspuns)`;
    }
    return `${localTutorReply({ session, question, selected, text })} (raspuns local; AI indisponibil: ${error.message})`;
  } finally {
    clearTimeout(timeout);
  }
}
