import React from "react";

export function AdminPage() {
  return (
    <main>
      <section className="content-page">
        <div className="page-header">
          <h1>Администраторам</h1>
          <p className="lead">Информация для администраторов и разработчиков</p>
        </div>

        <div className="page-content">
          <section className="content-section">
            <h2>О проекте</h2>
            <p>
              Phonetics Lab — это образовательная платформа для изучения английской фонетики. 
              Проект разработан с использованием современных веб-технологий.
            </p>
          </section>

          <section className="content-section">
            <h2>Технологии</h2>
            <ul>
              <li><strong>Frontend:</strong> React + React Router</li>
              <li><strong>Стили:</strong> CSS с кастомными переменными</li>
              <li><strong>ИИ:</strong> Google Gemini API</li>
              <li><strong>Сборка:</strong> Vite</li>
              <li><strong>Сервер:</strong> Node.js + Express</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>Структура проекта</h2>
            <ul>
              <li><strong>src/components/</strong> — Компоненты React</li>
              <li><strong>src/pages/</strong> — Страницы приложения</li>
              <li><strong>src/styles.css</strong> — Глобальные стили</li>
              <li><strong>server/</strong> — API сервер</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>API Endpoints</h2>
            <ul>
              <li><code>POST /api/pronunciation</code> — Анализ произношения</li>
              <li><code>GET /api/health</code> — Проверка состояния сервера</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>Переменные окружения</h2>
            <ul>
              <li><code>GOOGLE_API_KEY</code> — API ключ Google Gemini</li>
              <li><code>PORT</code> — Порт сервера (по умолчанию 8787)</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>Команды</h2>
            <ul>
              <li><code>npm run dev</code> — Запуск dev сервера</li>
              <li><code>npm run build</code> — Сборка проекта</li>
              <li><code>npm run preview</code> — Превью сборки</li>
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}