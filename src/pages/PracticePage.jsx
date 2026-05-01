import React, { useState, useCallback } from "react";
import { practiceTests } from "../data";

// ─── Generate 10 questions ─────────────────────────────────────────────────────
// We extend the base tests by generating variations
const QUESTION_POOL = [
  ...practiceTests,
  {
    type: "Звук → транскрипция",
    prompt: "Прослушайте звук: ship",
    audioText: "ship",
    question: "Какая транскрипция у первого звука?",
    answers: ["/s/", "/ʃ/", "/tʃ/", "/z/"],
    correct: "/ʃ/",
  },
  {
    type: "Звук → транскрипция",
    prompt: "Прослушайте звук: this",
    audioText: "this",
    question: "Какой звук стоит первым?",
    answers: ["/t/", "/s/", "/ð/", "/θ/"],
    correct: "/ð/",
  },
  {
    type: "Звук → транскрипция",
    prompt: "Прослушайте звук: bird",
    audioText: "bird",
    question: "Какой гласный звук в слове?",
    answers: ["/ɪ/", "/ɜː/", "/aɪ/", "/iː/"],
    correct: "/ɜː/",
  },
  {
    type: "Слово → транскрипция",
    prompt: "Слово: school",
    audioText: "school",
    question: "Выберите верную транскрипцию",
    answers: ["/skuːl/", "/ʃuːl/", "/skɒl/", "/stʃuːl/"],
    correct: "/skuːl/",
  },
  {
    type: "Транскрипция → слово",
    prompt: "Транскрипция: /ˈpɪktʃə/",
    audioText: "picture",
    question: "Какое слово соответствует?",
    answers: ["pitcher", "picture", "pizza", "picker"],
    correct: "picture",
  },
  {
    type: "Транскрипция → слово",
    prompt: "Транскрипция: /θɪŋk/",
    audioText: "think",
    question: "Какое слово соответствует?",
    answers: ["sink", "thing", "think", "drink"],
    correct: "think",
  },
  {
    type: "Звук → транскрипция",
    prompt: "Прослушайте: name",
    audioText: "name",
    question: "Какой гласный звук в слове name?",
    answers: ["/æ/", "/eɪ/", "/aɪ/", "/e/"],
    correct: "/eɪ/",
  },
];

function generateTest() {
  const shuffled = [...QUESTION_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function saveResult(pct) {
  const results = JSON.parse(localStorage.getItem("practice_results") || "[]");
  results.push({ pct, date: new Date().toISOString() });
  // keep last 20
  if (results.length > 20) results.splice(0, results.length - 20);
  localStorage.setItem("practice_results", JSON.stringify(results));
}

export function PracticePage() {
  const [questions, setQuestions] = useState(() => generateTest());
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { [idx]: answer }
  const [phase, setPhase] = useState("quiz"); // "quiz" | "result"

  const current = questions[currentIdx];
  const selectedAnswer = answers[currentIdx];

  function handleAnswer(answer) {
    if (selectedAnswer) return; // already answered
    setAnswers((prev) => ({ ...prev, [currentIdx]: answer }));
    speak(current.audioText);
  }

  function goNext() {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      // Calculate result
      const correct = Object.entries(answers).filter(
        ([i, ans]) => ans === questions[Number(i)].correct
      ).length;
      const pct = Math.round((correct / questions.length) * 100);
      saveResult(pct);
      setPhase("result");
    }
  }

  function goPrev() {
    if (currentIdx > 0) setCurrentIdx((i) => i - 1);
  }

  function startNew() {
    setQuestions(generateTest());
    setCurrentIdx(0);
    setAnswers({});
    setPhase("quiz");
  }

  const correctCount = Object.entries(answers).filter(
    ([i, ans]) => ans === questions[Number(i)].correct
  ).length;

  const totalAnswered = Object.keys(answers).length;
  const progressPct = Math.round((totalAnswered / questions.length) * 100);

  // Result screen
  if (phase === "result") {
    const pct = Math.round((correctCount / questions.length) * 100);
    const emoji = pct >= 80 ? "🏆" : pct >= 60 ? "👍" : "💪";
    const label = pct >= 80 ? "Отлично!" : pct >= 60 ? "Хороший результат" : "Нужно больше практики";
    return (
      <main className="practice-page">
        <div className="practice-result-screen">
          <div className="result-emoji">{emoji}</div>
          <h1 className="result-title">{label}</h1>
          <div className="result-score-ring">
            <svg viewBox="0 0 120 120" width="140" height="140">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(83,244,255,0.1)" strokeWidth="10" />
              <circle
                cx="60" cy="60" r="52"
                fill="none"
                stroke="url(#rg)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52 * pct / 100} ${2 * Math.PI * 52}`}
                transform="rotate(-90 60 60)"
              />
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#53f4ff" />
                  <stop offset="100%" stopColor="#6ba6ff" />
                </linearGradient>
              </defs>
              <text x="60" y="56" textAnchor="middle" fill="#f6fdff" fontSize="22" fontWeight="900">{pct}%</text>
              <text x="60" y="74" textAnchor="middle" fill="#a8c4d8" fontSize="11">{correctCount}/{questions.length}</text>
            </svg>
          </div>
          <p className="result-subtitle">Правильных ответов: <strong>{correctCount}</strong> из <strong>{questions.length}</strong></p>
          <p className="result-saved">✅ Результат сохранён в профиле</p>
          <div className="result-breakdown">
            {questions.map((q, i) => {
              const ans = answers[i];
              const ok = ans === q.correct;
              return (
                <div key={i} className={`breakdown-row ${ok ? "ok" : ans ? "fail" : "skip"}`}>
                  <span className="brow-num">{i + 1}</span>
                  <span className="brow-q">{q.prompt}</span>
                  <span className="brow-icon">{ok ? "✓" : ans ? "✗" : "—"}</span>
                </div>
              );
            })}
          </div>
          <button className="auth-submit" style={{ maxWidth: 320, alignSelf: "center" }} onClick={startNew}>
            🔄 Начать новый тест
          </button>
        </div>
      </main>
    );
  }

  // Quiz screen
  return (
    <main className="practice-page">
      <div className="practice-header">
        <div className="badge">Module 02</div>
        <h1>Практика</h1>
        <p>10 вопросов на знание звуков, транскрипции и произношения.</p>
      </div>

      {/* Progress bar */}
      <div className="quiz-progress-wrap">
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${((currentIdx + (selectedAnswer ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <span className="quiz-progress-label">Вопрос {currentIdx + 1} / {questions.length}</span>
      </div>

      <div className="quiz-main-card">
        {/* Question type badge */}
        <div className="quiz-type-badge">{current.type}</div>

        {/* Audio prompt */}
        <button className="quiz-audio-btn" type="button" onClick={() => speak(current.audioText)}>
          <span className="audio-play-icon">▶</span>
          <span>{current.prompt}</span>
        </button>

        <h2 className="quiz-question">{current.question}</h2>

        {/* Answers */}
        <div className="quiz-answers-grid">
          {current.answers.map((answer) => {
            let cls = "quiz-answer-btn";
            if (selectedAnswer) {
              if (answer === current.correct) cls += " correct";
              else if (answer === selectedAnswer) cls += " wrong";
              else cls += " dimmed";
            }
            return (
              <button
                key={answer}
                className={cls}
                type="button"
                onClick={() => handleAnswer(answer)}
                disabled={!!selectedAnswer}
              >
                {answer}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {selectedAnswer && (
          <div className={`quiz-feedback ${selectedAnswer === current.correct ? "feedback-ok" : "feedback-fail"}`}>
            {selectedAnswer === current.correct
              ? "✓ Верно! Повторите звук вслух для закрепления."
              : `✗ Верный ответ: ${current.correct}`}
          </div>
        )}

        {/* Navigation */}
        <div className="quiz-nav-row">
          <button className="quiz-nav-btn" type="button" onClick={goPrev} disabled={currentIdx === 0}>← Назад</button>
          {selectedAnswer && (
            <button className="quiz-nav-btn primary" type="button" onClick={goNext}>
              {currentIdx === questions.length - 1 ? "Завершить тест →" : "Следующий →"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
