import React from "react";
import { Link } from "react-router-dom";

export function BlogPage() {
  return (
    <main>
      <section className="content-page">
        <div className="page-header">
          <h1>Блог</h1>
          <p className="lead">Статьи и советы по изучению английской фонетики</p>
        </div>

        <div className="page-content">
          <section className="content-section">
            <h2>Скоро здесь появятся статьи</h2>
            <p>
              Мы работаем над созданием полезного контента для изучения английского произношения.
              Следите за обновлениями!
            </p>
          </section>

          <div className="blog-preview">
            <div className="blog-card">
              <h3>10 самых сложных звуков для русскоговорящих</h3>
              <p className="blog-meta">Скоро</p>
              <p>Узнайте, какие английские звуки вызывают наибольшие трудности и как их освоить.</p>
            </div>

            <div className="blog-card">
              <h3>Как правильно использовать транскрипцию</h3>
              <p className="blog-meta">Скоро</p>
              <p>Практическое руководство по чтению и использованию фонетической транскрипции.</p>
            </div>

            <div className="blog-card">
              <h3>Секреты британского и американского произношения</h3>
              <p className="blog-meta">Скоро</p>
              <p>Основные различия между британским и американским вариантами английского.</p>
            </div>
          </div>

          <section className="content-section">
            <h2>А пока...</h2>
            <p>Начните изучение с наших основных разделов:</p>
            <div className="page-actions">
              <Link className="primary-button" to="/theory">Теория</Link>
              <Link className="ghost-button" to="/practice">Практика</Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
