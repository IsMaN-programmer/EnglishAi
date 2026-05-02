import React, { useState, useCallback, useEffect } from "react";
import { getPracticeTests } from "../data";
import { getAdminSettings } from "../settings";
import { useSpeech } from "../hooks/useSpeech";

// ─── Generate 10 questions ─────────────────────────────────────────────────────
function generateTest() {
  const allTests = getPracticeTests();
  const customTests = allTests.filter(t => t.id); // Custom tests have an id
  const baseTests = allTests.filter(t => !t.id);

  // Take up to 5 random custom tests
  const shuffledCustom = [...customTests].sort(() => Math.random() - 0.5);
  const selectedCustom = shuffledCustom.slice(0, 5);

  // Fill the rest (up to 10) with random base tests
  const shuffledBase = [...baseTests].sort(() => Math.random() - 0.5);
  const selectedBase = shuffledBase.slice(0, 10 - selectedCustom.length);

  return [...selectedCustom, ...selectedBase].sort(() => Math.random() - 0.5);
}

function saveResult(pct) {
  const results = JSON.parse(localStorage.getItem("practice_results") || "[]");
  results.push({ pct, date: new Date().toISOString() });
  if (results.length > 20) results.splice(0, results.length - 20);
  localStorage.setItem("practice_results", JSON.stringify(results));
}

export function PracticePage() {
  const [settings, setSettings] = useState(getAdminSettings());
  const { speak, speakingText } = useSpeech();
  const [questions, setQuestions] = useState(() => generateTest());
  const [answers, setAnswers] = useState({}); // { [idx]: answer }
  const [phase, setPhase] = useState("quiz"); // "quiz" | "result"

  useEffect(() => {
    const handleStorage = () => setSettings(getAdminSettings());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  function handleAnswer(idx, answer) {
    if (answers[idx]) return; // already answered
    setAnswers((prev) => ({ ...prev, [idx]: answer }));
    speak(questions[idx].audioText);
  }

  function handleFinish() {
    const correct = Object.entries(answers).filter(
      ([i, ans]) => ans === questions[Number(i)].correct
    ).length;
    const pct = Math.round((correct / questions.length) * 100);
    saveResult(pct);
    setPhase("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startNew() {
    setQuestions(generateTest());
    setAnswers({});
    setPhase("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const correctCount = Object.entries(answers).filter(
    ([i, ans]) => ans === questions[Number(i)].correct
  ).length;

  const totalAnswered = Object.keys(answers).length;
  const allAnswered = totalAnswered === questions.length;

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

  // Quiz screen — all 10 questions visible
  return (
    <main className="practice-page">
      <div className="practice-header">
        <div className="badge">MODULE 02</div>
        <h1>{settings.pages.practiceTitle}</h1>
        <p>{settings.pages.practiceSubtitle}</p>
      </div>

      {/* Progress bar */}
      <div className="quiz-progress-wrap">
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${(totalAnswered / questions.length) * 100}%` }} />
        </div>
        <span className="quiz-progress-label">{totalAnswered} / {questions.length}</span>
      </div>

      {/* All questions */}
      <div className="quiz-all-questions">
        {questions.map((q, idx) => {
          const selectedAnswer = answers[idx];
          return (
            <div className="quiz-main-card" key={idx} id={`question-${idx}`}>
              <div className="quiz-card-header">
                <span className="quiz-card-num">Вопрос {idx + 1}</span>
                <span className="quiz-type-badge">{q.type}</span>
              </div>

              {/* Audio prompt */}
              <button className="quiz-audio-btn" type="button" onClick={() => speak(q.audioText)}>
                <span className="audio-play-icon">{speakingText === q.audioText ? "⏹" : "▶"}</span>
                <span>{q.prompt}</span>
              </button>

              <h2 className="quiz-question">{q.question}</h2>

              {/* Answers */}
              <div className="quiz-answers-grid">
                {q.answers.map((answer) => {
                  let cls = "quiz-answer-btn";
                  if (selectedAnswer) {
                    if (answer === q.correct) cls += " correct";
                    else if (answer === selectedAnswer) cls += " wrong";
                    else cls += " dimmed";
                  }
                  return (
                    <button
                      key={answer}
                      className={cls}
                      type="button"
                      onClick={() => handleAnswer(idx, answer)}
                      disabled={!!selectedAnswer}
                    >
                      {answer}
                    </button>
                  );
                })}
              </div>

              {/* Feedback */}
              {selectedAnswer && (
                <div className={`quiz-feedback ${selectedAnswer === q.correct ? "feedback-ok" : "feedback-fail"}`}>
                  {selectedAnswer === q.correct
                    ? "✓ Верно! Повторите звук вслух для закрепления."
                    : `✗ Верный ответ: ${q.correct}`}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Finish button */}
      <button
        className="quiz-finish-btn"
        type="button"
        onClick={handleFinish}
        disabled={!allAnswered}
      >
        {allAnswered ? "✅ Завершить тест" : `Ответьте на все вопросы (${totalAnswered}/${questions.length})`}
      </button>
    </main>
  );
}
