import React from "react";
import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <main>
      <section className="content-page">
        <div className="page-header">
          <h1>О проекте Phonetics Lab</h1>
          <p className="lead">Современный подход к изучению английского произношения</p>
        </div>

        <div className="page-content">
          <section className="content-section">
            <h2>Наша миссия</h2>
            <p>
              Phonetics Lab создан для того, чтобы сделать изучение английской фонетики доступным, 
              интерактивным и эффективным. Мы верим, что правильное произношение — это ключ к 
              уверенному общению на английском языке.
            </p>
          </section>

          <section className="content-section">
            <h2>Что мы предлагаем</h2>
            <div className="features-grid">
              <div className="feature-card">
                <h3>📚 Полная теория</h3>
                <p>Комплексный справочник по английской фонетике с подробными объяснениями каждого звука</p>
              </div>
              <div className="feature-card">
                <h3>✓ Практика</h3>
                <p>Интерактивные тесты для закрепления знаний и проверки понимания</p>
              </div>
              <div className="feature-card">
                <h3>🤖 ИИ-оценка</h3>
                <p>Персональная обратная связь от искусственного интеллекта на основе вашего произношения</p>
              </div>
              <div className="feature-card">
                <h3>🎯 Индивидуальный подход</h3>
                <p>Рекомендации адаптируются под ваш уровень и прогресс</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h2>Технологии</h2>
            <p>
              Мы используем современные веб-технологии и искусственный интеллект для создания 
              лучшего опыта обучения. Наш ИИ-тренажер работает на базе Google Gemini API, 
              обеспечивая точную оценку произношения и персональные рекомендации.
            </p>
          </section>

          <section className="content-section">
            <h2>Начните прямо сейчас</h2>
            <p>Готовы улучшить свое произношение? Начните с теории или сразу переходите к практике!</p>
            <div className="page-actions">
              <Link className="primary-button" to="/ai">Запустить ИИ-тренажер</Link>
              <Link className="ghost-button" to="/theory">Изучить теорию</Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
