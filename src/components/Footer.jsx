import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Top section: brand + nav columns */}
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">θ</span>
              <span className="footer-logo-label">
                <strong>Phonetics Lab</strong>
                <small>Фонетика · Практика · ИИ</small>
              </span>
            </Link>
            <p className="footer-about">
              Интерактивный тренажер английского произношения с ИИ-оценкой и
              персональными рекомендациями.
            </p>
            <div className="footer-socials">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="GitHub"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Twitter"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-nav-col">
            <h4>Обучение</h4>
            <nav>
              <Link to="/theory">Теория фонетики</Link>
              <Link to="/practice">Практические тесты</Link>
              <Link to="/ai">ИИ-тренажер</Link>
              <Link to="/phonemes">Справочник звуков</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <h4>Ресурсы</h4>
            <nav>
              <Link to="/about">О проекте</Link>
              <Link to="/how-it-works">Как это работает</Link>
              <Link to="/faq">Частые вопросы</Link>
              <Link to="/blog">Блог</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <h4>Поддержка</h4>
            <nav>
              <Link to="/contact">Связаться с нами</Link>
              <Link to="/privacy">Конфиденциальность</Link>
              <Link to="/terms">Условия</Link>
              <Link to="/admin">Админ панель</Link>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom bar */}
        <div className="footer-bottom-bar">
          <p>© 2026 Phonetics Lab. Все права защищены.</p>
          <p className="footer-tagline-text">Создано с ❤️ для изучающих фонетику</p>
        </div>
      </div>
    </footer>
  );
}
