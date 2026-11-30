import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  GraduationCap,
  Home,
  Layers,
  MessageCircle,
  Play,
  RotateCw,
  Send,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import React from "react";
import { useMemo, useState } from "react";
import {
  difficultyOrder,
  examDistribution,
  syllabus,
} from "./data.js";
import { getTutorReply } from "./aiTutor.js";
import {
  getBankSummary,
  getQuestionFromBank,
  loadQuestionBank,
} from "./questionBank.js";
import { questionSignature } from "./questionFactory.js";

const storageKey = "licenta-coach-progress-v1";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || { answers: [] };
  } catch {
    return { answers: [] };
  }
}

function saveProgress(progress) {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function subjectMeta(id) {
  return syllabus.find((item) => item.id === id) || syllabus[0];
}

function pickStudyQuestion({ discipline, topic, difficulty, avoidSignatures = [] }) {
  return getQuestionFromBank({ discipline, topic, difficulty, avoidSignatures });
}

function makeStudyExam() {
  const questions = [];
  const avoidSignatures = [];

  examDistribution.forEach(([discipline, count]) => {
    for (let index = 0; index < count; index += 1) {
      const difficulty = difficultyOrder[(index + Math.floor(Math.random() * 3)) % difficultyOrder.length];
      const question = pickStudyQuestion({ discipline, topic: "all", difficulty, avoidSignatures });
      if (!question) continue;
      questions.push(question);
      avoidSignatures.push(question.signature || questionSignature(question));
    }
  });

  return questions;
}

function App() {
  const [screen, setScreen] = useState("home");
  const [selectedSubject, setSelectedSubject] = useState("PA");
  const [session, setSession] = useState(null);
  const [progress, setProgress] = useState(loadProgress);
  const [bankSummary] = useState(() => getBankSummary(loadQuestionBank()));
  const [bankNotice, setBankNotice] = useState("");

  const stats = useMemo(() => buildStats(progress.answers), [progress]);

  function recordAnswer(question, selected) {
    const isCorrect = selected === question.answer;
    const nextProgress = {
      answers: [
        ...progress.answers,
        {
          id: question.id,
          discipline: question.discipline,
          topic: question.discipline,
          concept: question.concept,
          difficulty: question.difficulty,
          selected,
          answer: question.answer,
          correct: isCorrect,
          source: question.source || "generated",
          prompt: question.prompt,
          at: new Date().toISOString(),
        },
      ],
    };
    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function startOfficialExam() {
    setBankNotice("Examenul oficial nu are intrebari incarcate momentan. Il vom popula dintr-un fisier curat.");
    return;
    setSession({
      mode: "official",
      title: "Examen oficial",
      questions: [],
      current: 0,
      answers: {},
      revealed: {},
      chats: {},
    });
  }

  function startGeneratedExam() {
    const questions = makeStudyExam();
    if (!questions.length) {
      setBankNotice("Nu exista intrebari in banca. Urmatorul pas este sa incarcam un fisier verificat cu intrebari.");
      return;
    }
    setSession({
      mode: "generated-exam",
      title: "Simulare examen",
      questions,
      current: 0,
      answers: {},
      revealed: {},
      chats: {},
    });
  }

  function startSubjectPractice() {
    const subject = subjectMeta(selectedSubject);
    const first = pickStudyQuestion({
      discipline: selectedSubject,
      topic: "all",
      difficulty: "mediu",
    });
    if (!first) {
      setBankNotice("Nu exista intrebari pentru selectia curenta. Trebuie adaugata o banca verificata in fisier.");
      setScreen("home");
      return;
    }
    setSession({
      mode: "subject",
      title: subject.id,
      subtitle: subject.name,
      questions: [first],
      current: 0,
      answers: {},
      revealed: {},
      chats: {},
    });
  }

  function closeSession() {
    setSession(null);
  }

  return (
    <div className="app-shell">
      <div className="phone-frame">
        {session ? (
          <StudySession
            session={session}
            setSession={setSession}
            onClose={closeSession}
            onRecordAnswer={recordAnswer}
          />
        ) : (
          <>
            <TopBar stats={stats} />
            <main className="screen">
              {screen === "home" && (
                <HomeScreen
                  stats={stats}
                  bankSummary={bankSummary}
                  bankNotice={bankNotice}
                  onPractice={() => setScreen("subjects")}
                  onGeneratedExam={startGeneratedExam}
                  onOfficialExam={startOfficialExam}
                />
              )}
              {screen === "subjects" && (
                <SubjectsScreen
                  selectedSubject={selectedSubject}
                  setSelectedSubject={setSelectedSubject}
                  onStart={startSubjectPractice}
                />
              )}
              {screen === "exam" && (
                <ExamScreen onGeneratedExam={startGeneratedExam} onOfficialExam={startOfficialExam} />
              )}
              {screen === "progress" && <ProgressScreen stats={stats} progress={progress} />}
            </main>
            <BottomNav screen={screen} setScreen={setScreen} />
          </>
        )}
      </div>
    </div>
  );
}

function TopBar({ stats }) {
  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">Licenta 2026</p>
        <h1>Coach grile</h1>
      </div>
      <div className="score-pill">
        <Trophy size={16} />
        <span>{stats.accuracy}%</span>
      </div>
    </header>
  );
}

function formatBankDate(value) {
  if (!value) return "neactualizata";
  return new Intl.DateTimeFormat("ro-RO", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function HomeScreen({
  stats,
  bankSummary,
  bankNotice,
  onPractice,
  onGeneratedExam,
  onOfficialExam,
}) {
  return (
    <div className="stack">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Sesiune de invatare</p>
          <h2>Grile curate, ritm rapid, progres vizibil.</h2>
        </div>
        <div className="hero-stats" aria-label="Rezumat progres">
          <div>
            <span>Rezolvate</span>
            <strong>{stats.total}</strong>
          </div>
          <div>
            <span>Corecte</span>
            <strong>{stats.correct}</strong>
          </div>
          <div>
            <span>Acuratete</span>
            <strong>{stats.accuracy}%</strong>
          </div>
        </div>
      </section>

      <section className="quick-grid" aria-label="Moduri de lucru">
        <button className="action-tile teal" onClick={onPractice}>
          <BookOpen size={22} />
          <span className="tile-copy">
            <strong>Pe materie</strong>
            <small>Flux continuu</small>
          </span>
          <ChevronRight size={18} />
        </button>
        <button className="action-tile coral" onClick={onGeneratedExam}>
          <ClipboardList size={22} />
          <span className="tile-copy">
            <strong>Simulare</strong>
            <small>Structura oficiala</small>
          </span>
          <ChevronRight size={18} />
        </button>
        <button className="action-tile violet" onClick={onOfficialExam}>
          <GraduationCap size={22} />
          <span className="tile-copy">
            <strong>Oficial</strong>
            <small>Model verificat</small>
          </span>
          <ChevronRight size={18} />
        </button>
      </section>

      <section className="bank-panel">
        <div>
          <p className="eyebrow">Banca intrebari</p>
          <h3>{bankSummary.total} intrebari</h3>
          <small>
            {bankSummary.bySource?.curated || 0} curate · {bankSummary.bySource?.ai || 0} AI · Update: {formatBankDate(bankSummary.updatedAt)}
          </small>
          <p className="bank-notice">
            Generarea automata este dezactivata. Urmatoarea banca de intrebari trebuie introdusa ca fisier verificat.
          </p>
          {bankNotice && <p className="bank-notice">{bankNotice}</p>}
        </div>
        <div className="bank-strip" aria-hidden="true">
          <span style={{ width: `${Math.min(100, Math.round((bankSummary.total / 350) * 100))}%` }} />
        </div>
      </section>

      <section className="distribution">
        <div className="section-head">
          <Layers size={18} />
          <h3>Structura oficiala</h3>
        </div>
        {examDistribution.map(([id, count]) => {
          const subject = subjectMeta(id);
          return (
            <div className="distribution-line" key={id}>
              <span className="subject-dot" style={{ background: subject.color }} />
              <strong>{id}</strong>
              <span>{subject.name}</span>
              <b>{count}</b>
            </div>
          );
        })}
      </section>
    </div>
  );
}

function SubjectsScreen({
  selectedSubject,
  setSelectedSubject,
  onStart,
}) {
  return (
    <div className="stack">
      <section>
        <div className="section-head">
          <Target size={18} />
          <h2>Alege materia</h2>
        </div>
        <div className="subject-list">
          {syllabus.map((item) => (
            <button
              className={`subject-row ${selectedSubject === item.id ? "active" : ""}`}
              key={item.id}
              onClick={() => setSelectedSubject(item.id)}
            >
              <span className="subject-code" style={{ borderColor: item.color, color: item.color }}>
                {item.id}
              </span>
              <span>
                <strong>{item.name}</strong>
                <small>{item.examCount} grile in examen</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      <button className="primary-button" onClick={onStart}>
        <Play size={18} />
        Incepe grile
      </button>
    </div>
  );
}

function ExamScreen({ onGeneratedExam, onOfficialExam }) {
  return (
    <div className="stack">
      <section className="exam-choice">
        <div>
          <p className="eyebrow">15 intrebari</p>
          <h2>Simulare examen</h2>
          <p>Genereaza o sesiune noua cu distributia oficiala pe materii.</p>
        </div>
        <button className="primary-button" onClick={onGeneratedExam}>
          <ClipboardList size={18} />
          Porneste
        </button>
      </section>

      <section className="exam-choice official">
        <div>
          <p className="eyebrow">Model furnizat</p>
          <h2>Examen oficial</h2>
          <p>Rezolva exact modelul din PDF, cu barem si explicatii dupa raspuns.</p>
        </div>
        <button className="secondary-button" onClick={onOfficialExam}>
          <GraduationCap size={18} />
          Deschide
        </button>
      </section>

      <section className="distribution">
        <div className="section-head">
          <Layers size={18} />
          <h3>Compozitie examen</h3>
        </div>
        {examDistribution.map(([id, count]) => (
          <div className="distribution-line" key={id}>
            <span className="subject-dot" style={{ background: subjectMeta(id).color }} />
            <strong>{id}</strong>
            <span>{subjectMeta(id).name}</span>
            <b>{count}</b>
          </div>
        ))}
      </section>
    </div>
  );
}

function ProgressScreen({ stats, progress }) {
  const last = progress.answers.slice(-8).reverse();

  return (
    <div className="stack">
      <section className="stat-row">
        <Metric label="Total" value={stats.total} />
        <Metric label="Corecte" value={stats.correct} />
        <Metric label="Acuratete" value={`${stats.accuracy}%`} />
      </section>

      <section className="detail-grid">
        <div className="mini-panel">
          <span>Gresite</span>
          <strong>{stats.wrong}</strong>
        </div>
        <div className="mini-panel">
          <span>Serie corecta</span>
          <strong>{stats.streak}</strong>
        </div>
        <div className="mini-panel">
          <span>Oficiale</span>
          <strong>{stats.bySource.official?.total || 0}</strong>
        </div>
        <div className="mini-panel">
          <span>Generate</span>
          <strong>{stats.bySource.generated?.total || 0}</strong>
        </div>
        <div className="mini-panel">
          <span>Banca</span>
          <strong>{stats.bySource.bank?.total || 0}</strong>
        </div>
      </section>

      <section>
        <div className="section-head">
          <BarChart3 size={18} />
          <h2>Pe materii</h2>
        </div>
        <div className="progress-list">
          {syllabus.map((subject) => {
            const item = stats.bySubject[subject.id] || { total: 0, correct: 0 };
            const percent = item.total ? Math.round((item.correct / item.total) * 100) : 0;
            return (
              <div className="progress-line" key={subject.id}>
                <span className="subject-code" style={{ borderColor: subject.color, color: subject.color }}>
                  {subject.id}
                </span>
                <div>
                  <strong>{subject.name}</strong>
                  <small>
                    {item.correct}/{item.total} corecte
                  </small>
                  <div className="bar">
                    <span style={{ width: `${percent}%`, background: subject.color }} />
                  </div>
                </div>
                <b>{percent}%</b>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="section-head">
          <Sparkles size={18} />
          <h2>Dificultate</h2>
        </div>
        <div className="difficulty-grid">
          {difficultyOrder.map((difficulty) => {
            const item = stats.byDifficulty[difficulty] || { total: 0, correct: 0 };
            const percent = item.total ? Math.round((item.correct / item.total) * 100) : 0;
            return (
              <div className="difficulty-card" key={difficulty}>
                <strong>{difficulty}</strong>
                <span>{item.correct}/{item.total}</span>
                <div className="bar">
                  <span style={{ width: `${percent}%` }} />
                </div>
                <b>{percent}%</b>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="section-head">
          <Target size={18} />
          <h2>Materii de reparat</h2>
        </div>
        {stats.weakTopics.length === 0 ? (
          <p className="muted">Dupa cateva raspunsuri, aici apar temele cu cele mai multe greseli.</p>
        ) : (
          <div className="topic-table">
            {stats.weakTopics.map((item) => (
              <div className="topic-row" key={`${item.discipline}-${item.topic}`}>
                <span className="subject-code" style={{ borderColor: subjectMeta(item.discipline).color, color: subjectMeta(item.discipline).color }}>
                  {item.discipline}
                </span>
                <div>
                  <strong>{subjectMeta(item.discipline).name}</strong>
                  <small>{item.wrong} gresite din {item.total}</small>
                </div>
                <b>{item.accuracy}%</b>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="section-head">
          <BookOpen size={18} />
          <h2>Pe materii</h2>
        </div>
        {stats.topicRows.length === 0 ? (
          <p className="muted">Nu exista inca date pe materii.</p>
        ) : (
          <div className="topic-table compact">
            {stats.topicRows.map((item) => (
              <div className="topic-row" key={`${item.discipline}-${item.topic}`}>
                <span className="status-badge">{item.discipline}</span>
                <div>
                  <strong>{subjectMeta(item.discipline).name}</strong>
                  <small>{item.correct}/{item.total} corecte</small>
                </div>
                <b>{item.accuracy}%</b>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="section-head">
          <XCircle size={18} />
          <h2>Ultimele greseli</h2>
        </div>
        {stats.recentMistakes.length === 0 ? (
          <p className="muted">Nu ai greseli in istoricul salvat.</p>
        ) : (
          <div className="mistake-list">
            {stats.recentMistakes.map((item) => (
              <div className="mistake-card" key={`${item.id}-${item.at}`}>
                <span>{item.discipline} - {item.difficulty}</span>
                <strong>{item.concept || subjectMeta(item.discipline).name}</strong>
                <p>{item.prompt}</p>
                <small>Ai ales {item.selected}, corect era {item.answer}</small>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="section-head">
          <RotateCw size={18} />
          <h2>Ultimele raspunsuri</h2>
        </div>
        {last.length === 0 ? (
          <p className="muted">Inca nu ai raspuns la nicio grila.</p>
        ) : (
          <div className="history-list">
            {last.map((item) => (
              <div className="history-row" key={`${item.id}-${item.at}`}>
                {item.correct ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                <span>
                  <strong>{item.discipline}</strong> - {subjectMeta(item.discipline).name}
                  <small>{item.difficulty} - {item.source || "generated"}</small>
                </span>
                <b>{item.selected}</b>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function QuestionPrompt({ prompt }) {
  const parts = String(prompt || "").split(/```(?:[a-zA-Z0-9_-]+)?\s*([\s\S]*?)```/g);

  if (parts.length === 1) return <h2>{prompt}</h2>;

  return (
    <div className="prompt-block">
      {parts.map((part, index) => {
        const text = part.trim();
        if (!text) return null;
        if (index % 2 === 1) {
          return <pre key={`code-${index}`}>{text}</pre>;
        }
        return <h2 key={`text-${index}`}>{text}</h2>;
      })}
    </div>
  );
}

function StudySession({ session, setSession, onClose, onRecordAnswer }) {
  const [chatDraft, setChatDraft] = useState("");
  const [chatSending, setChatSending] = useState(false);
  const question = session.questions[session.current];
  const complete = session.current >= session.questions.length || !question;

  if (complete) {
    return <SessionSummary session={session} onClose={onClose} />;
  }

  const selected = session.answers[question.id];
  const answered = Boolean(selected);
  const revealed = Boolean(session.revealed?.[question.id]);
  const correct = selected === question.answer;
  const subject = subjectMeta(question.discipline);
  const chat = session.chats[question.id] || [];
  const continuousSession = session.mode === "subject";
  const sessionAnswered = session.questions.filter((item) => session.answers[item.id]);
  const sessionCorrect = sessionAnswered.filter((item) => session.answers[item.id] === item.answer).length;
  const sessionAccuracy = sessionAnswered.length ? Math.round((sessionCorrect / sessionAnswered.length) * 100) : 0;

  function updateSession(patch) {
    setSession((current) => ({ ...current, ...patch }));
  }

  function submitAnswer(key) {
    if (answered) return;
    updateSession({
      answers: {
        ...session.answers,
        [question.id]: key,
      },
      revealed: {
        ...(session.revealed || {}),
        [question.id]: false,
      },
    });
    onRecordAnswer(question, key);
  }

  function revealAnswer() {
    updateSession({
      revealed: {
        ...(session.revealed || {}),
        [question.id]: true,
      },
    });
  }

  function goNext() {
    if (session.current + 1 >= session.questions.length) {
      if (continuousSession && appendQuestionByDifficulty(question.difficulty)) return;
      updateSession({ current: session.questions.length });
      return;
    }
    updateSession({ current: session.current + 1 });
  }

  function goPrevious() {
    updateSession({ current: Math.max(0, session.current - 1) });
  }

  function appendQuestionByDifficulty(difficulty, count = 1) {
    const avoidSignatures = session.questions.map((item) => item.signature || questionSignature(item));
    const extra = [];
    for (let index = 0; index < count; index += 1) {
      const nextQuestion = pickStudyQuestion({
        discipline: question.discipline,
        topic: "all",
        difficulty,
        avoidSignatures,
      });
      if (!nextQuestion) break;
      extra.push(nextQuestion);
      avoidSignatures.push(nextQuestion.signature);
    }
    if (!extra.length) return false;
    updateSession({
      questions: [...session.questions, ...extra],
      current: session.questions.length,
    });
    return true;
  }

  async function sendChat() {
    const text = chatDraft.trim();
    if (!text || chatSending) return;
    setChatSending(true);
    setChatDraft("");
    setSession((current) => ({
      ...current,
      chats: {
        ...current.chats,
        [question.id]: [...(current.chats[question.id] || []), { role: "user", text }],
      },
    }));
    const reply = await getTutorReply({ session, question, selected, text });
    setSession((current) => ({
      ...current,
      chats: {
        ...current.chats,
        [question.id]: [...(current.chats[question.id] || []), { role: "coach", text: reply }],
      },
    }));
    setChatSending(false);
  }

  return (
    <div className="study-layout">
      <header className="study-top">
        <button className="icon-button" onClick={onClose} aria-label="Inchide sesiunea">
          <ArrowLeft size={20} />
        </button>
        <div>
          <p className="eyebrow">{session.title}</p>
          <h1>{question.discipline} - {question.difficulty}</h1>
        </div>
        <span className="counter">
          {Math.min(session.current + 1, session.questions.length)}/{session.questions.length}
        </span>
      </header>

      <div className="progress-track">
        <span style={{ width: `${((session.current + 1) / session.questions.length) * 100}%` }} />
      </div>

      <section className="session-report" aria-label="Raport intrebari parcurse">
        <div>
          <span>Corecte</span>
          <strong>{sessionCorrect}/{sessionAnswered.length}</strong>
        </div>
        <div>
          <span>Parcurse</span>
          <strong>{sessionAnswered.length}</strong>
        </div>
        <div>
          <span>Acuratete</span>
          <strong>{sessionAccuracy}%</strong>
        </div>
      </section>

      <main className="study-scroll">
        <section className="question-surface">
          <div className="question-meta">
            <span style={{ borderColor: subject.color, color: subject.color }}>{question.discipline}</span>
            <small>{question.concept || subject.name}</small>
          </div>
          <QuestionPrompt prompt={question.prompt} />
          {question.code && <pre>{question.code}</pre>}
        </section>

        <section className="options-list" aria-label="Variante de raspuns">
          {question.options.map(([key, text]) => {
            const isSelected = selected === key;
            const isAnswer = question.answer === key;
            let state = "";
            if (answered && !revealed && isSelected && correct) state = "correct";
            if (answered && !revealed && isSelected && !correct) state = "wrong";
            if (revealed && isAnswer) state = "correct";
            if (revealed && isSelected && !isAnswer) state = "wrong";
            return (
              <button
                className={`option-button ${state}`}
                key={key}
                onClick={() => submitAnswer(key)}
                disabled={answered}
              >
                <span>{key}</span>
                <strong>{text}</strong>
              </button>
            );
          })}
        </section>

        {answered && !revealed && (
          <section className={`feedback pending ${correct ? "correct" : "wrong"}`}>
            <div className="feedback-title">
              {correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
              <h3>{correct ? "Corect" : `Gresit - corect era ${question.answer}`}</h3>
            </div>
            <p>Explicatia ramane ascunsa pana o ceri.</p>
            <button className="wide-ghost" onClick={revealAnswer}>
              <BookOpen size={16} />
              Vezi explicatia
            </button>
          </section>
        )}

        {answered && revealed && (
          <section className={`feedback ${correct ? "correct" : "wrong"}`}>
            <div className="feedback-title">
              {correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
              <h3>{correct ? "Corect" : `Corect era ${question.answer}`}</h3>
            </div>
            <div className="rule-box">
              <strong>Regula</strong>
              <p>{question.keyRule}</p>
            </div>
            <div className="solution-steps">
              <strong>Rezolvare pe pasi</strong>
              <ol>
                {question.steps.map((step, index) => (
                  <li key={`${question.id}-step-${index}`}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="wrong-grid">
              <strong>Capcane in variante</strong>
              {question.options
                .filter(([key]) => key !== question.answer)
                .map(([key, text]) => (
                  <p key={`${question.id}-wrong-${key}`}>
                    <b>{key}</b> {text}: {question.wrong?.[key]}
                  </p>
                ))}
            </div>

          </section>
        )}

        {answered && (
          <section className="chat-panel">
            <div className="section-head">
              <MessageCircle size={18} />
              <h3>Continua de aici</h3>
            </div>
            <div className="chat-log">
              {chat.length === 0 ? (
                <p className="muted">Poti intreba "de ce nu A?", "pasi", "regula", "formula" sau "ce capcana era?".</p>
              ) : (
                chat.map((item, index) => (
                  <p className={`bubble ${item.role}`} key={`${item.role}-${index}`}>
                    {item.text}
                  </p>
                ))
              )}
              {chatSending && <p className="bubble coach">AI-ul raspunde...</p>}
            </div>
            <div className="chat-input">
              <input
                value={chatDraft}
                onChange={(event) => setChatDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") sendChat();
                }}
                placeholder="Intreaba despre raspuns..."
              />
              <button className="icon-button filled" onClick={sendChat} disabled={chatSending} aria-label="Trimite mesaj">
                <Send size={18} />
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className={`study-footer ${continuousSession ? "with-difficulty" : ""}`}>
        <button className="secondary-button" onClick={goPrevious} disabled={session.current === 0}>
          <ArrowLeft size={17} />
          Inapoi
        </button>
        {continuousSession && (
          <div className="difficulty-menu">
            <button className="secondary-button difficulty-trigger" disabled={!answered}>
              <Sparkles size={17} />
              Nivel
            </button>
            {answered && (
              <div className="difficulty-menu-panel" aria-label="Alege dificultatea urmatoarei intrebari">
                {difficultyOrder.map((difficulty) => (
                  <button
                    className={question.difficulty === difficulty ? "active" : ""}
                    key={difficulty}
                    onClick={() => appendQuestionByDifficulty(difficulty)}
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        <button className="primary-button" onClick={goNext} disabled={!answered}>
          {session.current + 1 >= session.questions.length && !continuousSession ? "Final" : "Next"}
          <ArrowRight size={17} />
        </button>
      </footer>
    </div>
  );
}

function SessionSummary({ session, onClose }) {
  const answered = Object.keys(session.answers);
  const correct = session.questions.filter((question) => session.answers[question.id] === question.answer).length;
  const percent = answered.length ? Math.round((correct / answered.length) * 100) : 0;

  return (
    <div className="summary-screen">
      <div className="summary-mark">
        <Trophy size={42} />
      </div>
      <p className="eyebrow">{session.title}</p>
      <h1>{correct}/{answered.length} corecte</h1>
      <p>Acuratete {percent}%. Sesiunea ramane salvata in progresul local.</p>
      <button className="primary-button" onClick={onClose}>
        <Home size={18} />
        Inapoi acasa
      </button>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function BottomNav({ screen, setScreen }) {
  const items = [
    ["home", Home, "Acasa"],
    ["subjects", BookOpen, "Materii"],
    ["exam", ClipboardList, "Examen"],
    ["progress", BarChart3, "Progres"],
  ];

  return (
    <nav className="bottom-nav">
      {items.map(([id, Icon, label]) => (
        <button className={screen === id ? "active" : ""} key={id} onClick={() => setScreen(id)}>
          <Icon size={19} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function buildStats(answers) {
  const total = answers.length;
  const correct = answers.filter((item) => item.correct).length;
  const wrong = total - correct;
  const bySubject = {};
  const byTopic = {};
  const byDifficulty = {};
  const bySource = {};

  answers.forEach((item) => {
    const source = item.source || "generated";
    const category = item.discipline;
    const topicKey = `${category}|${category}`;

    if (!bySubject[item.discipline]) bySubject[item.discipline] = { total: 0, correct: 0 };
    bySubject[item.discipline].total += 1;
    if (item.correct) bySubject[item.discipline].correct += 1;

    if (!byTopic[topicKey]) {
      byTopic[topicKey] = {
        discipline: item.discipline,
        topic: category,
        total: 0,
        correct: 0,
        wrong: 0,
      };
    }
    byTopic[topicKey].total += 1;
    if (item.correct) byTopic[topicKey].correct += 1;
    else byTopic[topicKey].wrong += 1;

    if (!byDifficulty[item.difficulty]) byDifficulty[item.difficulty] = { total: 0, correct: 0 };
    byDifficulty[item.difficulty].total += 1;
    if (item.correct) byDifficulty[item.difficulty].correct += 1;

    if (!bySource[source]) bySource[source] = { total: 0, correct: 0 };
    bySource[source].total += 1;
    if (item.correct) bySource[source].correct += 1;
  });

  const topicRows = Object.values(byTopic)
    .map((item) => ({
      ...item,
      accuracy: item.total ? Math.round((item.correct / item.total) * 100) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total || a.topic.localeCompare(b.topic));

  const weakTopics = topicRows.filter((item) => item.wrong > 0).slice(0, 5);
  const recentMistakes = answers.filter((item) => !item.correct).slice(-5).reverse();
  let streak = 0;
  for (let i = answers.length - 1; i >= 0; i -= 1) {
    if (!answers[i].correct) break;
    streak += 1;
  }

  return {
    total,
    correct,
    wrong,
    accuracy: total ? Math.round((correct / total) * 100) : 0,
    bySubject,
    byTopic,
    byDifficulty,
    bySource,
    topicRows,
    weakTopics,
    recentMistakes,
    streak,
  };
}

export default App;
