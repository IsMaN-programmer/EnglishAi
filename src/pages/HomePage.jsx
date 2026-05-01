import React from "react";
import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <main>
      <section className="hero-content">
        <div className="hero-copy">
          <div className="badge">Interactive English Phonetics</div>
          <h1>Веб-тренажер произношения&nbsp;с голографическим ИИ</h1>
          <p>
            Изучайте английские звуки, транскрипцию и артикуляцию через живую визуализацию,
            тесты, аудиоволны и персональные рекомендации ИИ.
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
          <h2>Как это работает?</h2>
          <p>
            Phonetics Lab — это интерактивная платформа для изучения английского произношения.
            Мы объединили теорию фонетики, практические упражнения и современные технологии ИИ
            для создания эффективного инструмента обучения.
          </p>
          
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Изучите теорию</h3>
              <p>Познакомьтесь с английскими звуками, транскрипцией и правилами чтения. Полный справочник с аудио-примерами для каждого из 44 звуков английского языка.</p>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <h3>Практикуйтесь</h3>
              <p>Проходите интерактивные тесты и закрепляйте знания. Более 100 упражнений на распознавание звуков, чтение транскрипции и правила произношения.</p>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <h3>Получайте обратную связь</h3>
              <p>ИИ-тренажер оценит ваше произношение и даст персональные рекомендации. Используйте Google Gemini AI для точной оценки от 0 до 10 баллов.</p>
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
          <h2>Готовы улучшить свое произношение?</h2>
          <p>Начните тренировку прямо сейчас и получите мгновенную обратную связь от ИИ</p>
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
