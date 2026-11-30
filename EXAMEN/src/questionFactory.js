export const topicGuides = {};

export function questionSignature(question) {
  const correctText = question.correctText || question.options?.find(([key]) => key === question.answer)?.[1] || question.answer || "";
  return `${question.discipline}|${question.topic}|${question.prompt}|${question.code || ""}|${correctText}`
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function enrichQuestion(question) {
  const correctText = question.options?.find(([key]) => key === question.answer)?.[1] || question.answer;
  const enriched = {
    ...question,
    keyRule: question.keyRule || "Leaga raspunsul de definitia exacta si de conditiile din enunt.",
    steps:
      question.steps ||
      [
        `Concept testat: ${question.topic}.`,
        `Varianta corecta este ${question.answer}: ${correctText}.`,
        question.explanation || "Explicatia trebuie completata in banca de intrebari.",
      ],
    wrong:
      question.wrong ||
      Object.fromEntries(
        (question.options || [])
          .filter(([key]) => key !== question.answer)
          .map(([key, text]) => [key, `Varianta ${key} (${text}) nu respecta rationamentul corect.`]),
      ),
  };
  return {
    ...enriched,
    signature: enriched.signature || questionSignature(enriched),
  };
}

export function generateQuestion() {
  return null;
}

export function generateGeneratedExam() {
  return [];
}
