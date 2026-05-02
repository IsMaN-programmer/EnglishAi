import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAdminSettings } from "../settings";

export function HomePage() {
  const [settings, setSettings] = useState(getAdminSettings());

  useEffect(() => {
    const handleStorage = () => setSettings(getAdminSettings());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <main>
      <section className="hero-content">
        <div className="hero-copy">
          <div className="badge">{settings.hero.badge}</div>
          <h1>{settings.hero.title.replace("произношения с", "произношения\u00A0с")}</h1>
          <p>
            {settings.hero.subtitle}
          </p>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">44</div>
              <div className="stat-label">Звука английского языка</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100+</div>
              <div className="stat-label">Интерактивных упражнений</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">AI</div>
              <div className="stat-label">Персональная оценка</div>
            </div>
          </div>
          
          <div className="hero-actions">
            <Link className="primary-button" to="/ai">
              Запустить тренировку
            </Link>
            <Link className="ghost-button" to="/practice">
              Посмотреть практику
            </Link>
          </div>
        </div>

        <div className="stage" aria-label="Голографическая модель горла и голосовых связок">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="sound-wave wave-one" />
          <div className="sound-wave wave-two" />

          <div className="throat-hologram">
            <svg viewBox="0 0 360 500" role="img" aria-label="Голограмма горла">
              <defs>
                <linearGradient id="tubeGradient" x1="0" x2="1">
                  <stop offset="0%" stopColor="#76f8ff" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#f6fdff" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#36b7ff" stopOpacity="0.28" />
                </linearGradient>
                <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="45%" stopColor="#4de7ff" />
                  <stop offset="100%" stopColor="#0c3e77" stopOpacity="0" />
                </radialGradient>
                <filter id="softGlow">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <ellipse cx="180" cy="85" rx="82" ry="50" fill="none" stroke="#8ff7ff" strokeWidth="3" opacity="0.75" />
              <path
                className="tube"
                d="M138 120 C132 180 128 248 132 330 C136 410 154 456 180 456 C206 456 224 410 228 330 C232 248 228 180 222 120"
                fill="url(#tubeGradient)"
                stroke="#8ff7ff"
                strokeWidth="3"
              />
              <path d="M112 142 C75 187 65 260 93 330" fill="none" stroke="#35c7ff" strokeWidth="2" opacity="0.35" />
              <path d="M248 142 C285 187 295 260 267 330" fill="none" stroke="#35c7ff" strokeWidth="2" opacity="0.35" />
              <g className="vocal-cords" filter="url(#softGlow)">
                <ellipse cx="180" cy="260" rx="68" ry="42" fill="url(#glow)" opacity="0.58" />
                <path className="cord cord-left" d="M122 255 C148 238 168 237 180 260 C166 280 144 285 122 268" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
                <path className="cord cord-right" d="M238 255 C212 238 192 237 180 260 C194 280 216 285 238 268" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
                <path d="M138 300 C165 318 195 318 222 300" fill="none" stroke="#7df8ff" strokeWidth="4" strokeLinecap="round" />
              </g>
              <g className="phoneme-particles">
                <text x="88" y="225">æ</text>
                <text x="250" y="220">ʃ</text>
                <text x="98" y="340">θ</text>
                <text x="240" y="355">ŋ</text>
                <text x="167" y="170">iː</text>
              </g>
            </svg>
            <div className="pulse-ring" />
          </div>
        </div>
      </section>

      <section className="home-about">
        <div className="about-content">
          <h2>{settings.about.title}</h2>
          <p>
            {settings.about.description}
          </p>
          
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>{settings.about.step1title}</h3>
              <p>{settings.about.step1text}</p>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <h3>{settings.about.step2title}</h3>
              <p>{settings.about.step2text}</p>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <h3>{settings.about.step3title}</h3>
              <p>{settings.about.step3text}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-features-extended">
        <div className="features-extended-content">
          <h2>Почему Phonetics Lab?</h2>
          <div className="features-extended-grid">
            <div className="feature-extended">
              <div className="feature-icon">🎯</div>
              <h3>Научный подход</h3>
              <p>Все материалы основаны на международной фонетической транскрипции (IPA) и современных методиках преподавания английского языка.</p>
            </div>
            
            <div className="feature-extended">
              <div className="feature-icon">🚀</div>
              <h3>Быстрый прогресс</h3>
              <p>Структурированная программа обучения позволяет освоить основы фонетики за несколько недель регулярных занятий.</p>
            </div>
            
            <div className="feature-extended">
              <div className="feature-icon">💡</div>
              <h3>Интерактивность</h3>
              <p>Живые визуализации, аудио-примеры и мгновенная обратная связь делают обучение увлекательным и эффективным.</p>
            </div>
            
            <div className="feature-extended">
              <div className="feature-icon">🤖</div>
              <h3>Технологии ИИ</h3>
              <p>Искусственный интеллект анализирует ваше произношение и предоставляет персональные рекомендации для улучшения.</p>
            </div>
            
            <div className="feature-extended">
              <div className="feature-icon">📱</div>
              <h3>Доступность</h3>
              <p>Занимайтесь в любое время и в любом месте. Платформа работает на всех устройствах — компьютерах, планшетах и смартфонах.</p>
            </div>
            
            <div className="feature-extended">
              <div className="feature-icon">🆓</div>
              <h3>Бесплатно</h3>
              <p>Все функции платформы доступны бесплатно без ограничений. Никаких скрытых платежей или подписок.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-content">
          <h2>{settings.cta.title}</h2>
          <p>{settings.cta.subtitle}</p>
          <div className="cta-buttons">
            <Link className="primary-button" to="/ai">
              Начать тренировку
            </Link>
            <Link className="ghost-button" to="/theory">
              Изучить теорию
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
