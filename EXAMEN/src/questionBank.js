import { buildRealQuestions } from "./realQuestionPacks.js";
import { questionSignature } from "./questionFactory.js";

const bankStorageKey = "licenta-coach-question-bank-v4-category";

export function topicBankKey(discipline, topic) {
  return `${discipline}::${topic || discipline}`;
}

function canUseStorage() {
  return typeof localStorage !== "undefined";
}

export function loadQuestionBank() {
  const builtIn = {
    questions: buildRealQuestions(),
    updatedAt: null,
    builtIn: true,
  };
  if (!canUseStorage()) return builtIn;
  try {
    const parsed = JSON.parse(localStorage.getItem(bankStorageKey));
    return parsed?.questions?.length ? parsed : builtIn;
  } catch {
    return builtIn;
  }
}

export function saveQuestionBank(bank) {
  if (!canUseStorage()) return;
  localStorage.setItem(bankStorageKey, JSON.stringify(bank));
}

export function buildLocalQuestionBank({ perTopicDifficulty = 5 } = {}) {
  const bank = {
    questions: buildRealQuestions(),
    updatedAt: new Date().toISOString(),
  };
  saveQuestionBank(bank);
  return bank;
}

function pauseForUi() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export async function buildLocalQuestionBankAsync({ perTopicDifficulty = 5, chunkSize = 12 } = {}) {
  await pauseForUi();
  const bank = {
    questions: buildRealQuestions(),
    updatedAt: new Date().toISOString(),
  };
  saveQuestionBank(bank);
  return bank;
}

export function normalizeExternalQuestion(raw) {
  if (!raw || !Array.isArray(raw.options) || raw.options.length !== 4) return null;
  if (!Number.isInteger(raw.answerIndex) || raw.answerIndex < 0 || raw.answerIndex > 3) return null;
  if (!raw.discipline || !raw.prompt || !raw.explanation) return null;

  const discipline = String(raw.discipline).trim();
  const answer = ["A", "B", "C", "D"][raw.answerIndex];
  const options = raw.options.map((option, index) => [["A", "B", "C", "D"][index], String(option)]);
  const question = {
    id: `ai-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    source: "ai",
    discipline,
    topic: discipline,
    concept: raw.concept || raw.topic || undefined,
    difficulty: ["usor", "mediu", "greu"].includes(raw.difficulty) ? raw.difficulty : "mediu",
    prompt: raw.prompt,
    code: raw.code || undefined,
    figure: raw.figure || undefined,
    options,
    answer,
    correctText: String(raw.options[raw.answerIndex]),
    explanation: raw.explanation,
    steps: Array.isArray(raw.steps) && raw.steps.length ? raw.steps.map(String) : [raw.explanation],
    keyRule: raw.keyRule || undefined,
    wrong: Object.fromEntries(
      options
        .filter(([key]) => key !== answer)
        .map(([key, text]) => [key, raw.wrong?.[key] || `Varianta ${key} (${text}) nu respecta rationamentul corect.`]),
    ),
  };
  return {
    ...question,
    signature: questionSignature(question),
  };
}

export function mergeQuestionsIntoBank(externalQuestions) {
  const bank = loadQuestionBank();
  const seen = new Set(bank.questions.map((question) => question.signature || questionSignature(question)));
  const seenPrompts = new Set(
    bank.questions.map((question) => `${question.discipline}|${String(question.prompt).toLowerCase().trim()}`),
  );
  const additions = [];
  let rejected = 0;

  externalQuestions.forEach((raw) => {
    const normalized = normalizeExternalQuestion(raw);
    if (!normalized) {
      rejected += 1;
      return;
    }
    const promptKey = `${normalized.discipline}|${String(normalized.prompt).toLowerCase().trim()}`;
    if (seen.has(normalized.signature) || seenPrompts.has(promptKey)) {
      rejected += 1;
      return;
    }
    seen.add(normalized.signature);
    seenPrompts.add(promptKey);
    additions.push({ ...normalized, bankedAt: new Date().toISOString() });
  });

  const nextBank = {
    questions: [...bank.questions, ...additions],
    updatedAt: new Date().toISOString(),
  };
  saveQuestionBank(nextBank);
  return { bank: nextBank, added: additions.length, rejected };
}

export function getBankSummary(bank = loadQuestionBank()) {
  const bySubject = {};
  const bySource = {};
  const byTopic = {};
  bank.questions.forEach((question) => {
    const category = question.discipline;
    const key = topicBankKey(question.discipline, category);
    bySubject[question.discipline] = (bySubject[question.discipline] || 0) + 1;
    bySource[question.source || "generated"] = (bySource[question.source || "generated"] || 0) + 1;
    if (!byTopic[key]) {
      byTopic[key] = {
        discipline: question.discipline,
        topic: category,
        total: 0,
        byDifficulty: { usor: 0, mediu: 0, greu: 0 },
        bySource: {},
      };
    }
    byTopic[key].total += 1;
    byTopic[key].byDifficulty[question.difficulty] = (byTopic[key].byDifficulty[question.difficulty] || 0) + 1;
    byTopic[key].bySource[question.source || "generated"] =
      (byTopic[key].bySource[question.source || "generated"] || 0) + 1;
  });
  return {
    total: bank.questions.length,
    updatedAt: bank.updatedAt,
    bySubject,
    bySource,
    byTopic,
  };
}

export function getTopicBankStats({ discipline, topic }, bank = loadQuestionBank()) {
  const summary = getBankSummary(bank);
  return (
    summary.byTopic[topicBankKey(discipline, topic)] || {
      discipline,
      topic,
      total: 0,
      byDifficulty: { usor: 0, mediu: 0, greu: 0 },
      bySource: {},
    }
  );
}

export function getSubjectBankStats({ discipline, topics = [] }, bank = loadQuestionBank()) {
  const summary = getBankSummary(bank);
  const categoryRow =
    summary.byTopic[topicBankKey(discipline, discipline)] || {
      discipline,
      topic: discipline,
      total: 0,
      byDifficulty: { usor: 0, mediu: 0, greu: 0 },
      bySource: {},
    };

  return {
    discipline,
    total: categoryRow.total,
    byDifficulty: categoryRow.byDifficulty,
    topics: [categoryRow],
    readyForInitialTarget: categoryRow.total >= 50,
  };
}

export function getTopicQuestions({ discipline, topic }, bank = loadQuestionBank()) {
  return bank.questions.filter((question) => question.discipline === discipline);
}

export function getSubjectQuestions({ discipline }, bank = loadQuestionBank()) {
  return bank.questions.filter((question) => question.discipline === discipline);
}

export function getQuestionFromBank({ discipline, topic, difficulty, avoidSignatures = [] }) {
  const bank = loadQuestionBank();
  const avoided = new Set(avoidSignatures);
  const categoryQuestions = bank.questions.filter((question) => question.discipline === discipline);
  const matches = categoryQuestions.filter((question) => {
    const signature = question.signature || questionSignature(question);
    return (
      (!difficulty || question.difficulty === difficulty) &&
      !avoided.has(signature)
    );
  });

  const categoryFallback = categoryQuestions.filter((question) => {
    const signature = question.signature || questionSignature(question);
    return !avoided.has(signature);
  });
  const repeatDifficulty = categoryQuestions.filter((question) => !difficulty || question.difficulty === difficulty);

  const pool =
    matches.length ? matches : categoryFallback.length ? categoryFallback : repeatDifficulty.length ? repeatDifficulty : categoryQuestions;
  const curatedPool = pool.filter((question) => question.source === "curated");
  const finalPool = curatedPool.length ? curatedPool : pool;
  if (!finalPool.length) return null;
  const picked = finalPool[Math.floor(Math.random() * finalPool.length)];
  return {
    ...picked,
    id: `bank-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    source: "bank",
    signature: picked.signature || questionSignature(picked),
  };
}
