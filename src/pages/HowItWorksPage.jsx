import React from "react";
import { Link } from "react-router-dom";

export function HowItWorksPage() {
  return (
    <main>
      <section className="content-page">
        <div className="page-header">
          <h1>Как это работает</h1>
          <p className="lead">Пошаговое руководство по использованию Phonetics Lab</p>
        </div>

        <div className="page-content">
          <section className="content-section">
            <h2>Процесс обучения</h2>
            <p>
              Phonetics Lab предлагает структурированный подход к изучению английской фонетики. 
              Следуйте этим шагам для достижения наилучших результатов.
            </p>
          </section>

          <div className="steps-detailed">
            <div className="step-detailed">
              <div className="step-number-large">1</div>
              <div className="step-content">
                <h3>Изучите теорию</h3>
                <p>
                  Начните с раздела "Теория", где вы найдете полный справочник английской фонетики:
                </p>
                <ul>
                  <li>Английский алфавит с транскрипцией</li>
                  <li>44 звука английского языка (гласные и согласные)</li>
                  <li>Правила чтения букв в различных позициях</li>
                  <li>Аудио-примеры для каждого звука</li>
                </ul>
                <Link className="secondary-button" to="/theory">Перейти к теории</Link>
              </div>
            </div>

            <div className="step-detailed">
              <div className="step-number-large">2</div>
              <div className="step-content">
                <h3>Практикуйтесь с тестами</h3>
                <p>
                  Закрепите знания с помощью интерактивных тестов:
                </p>
                <ul>
                  <li>Определение звука по транскрипции</li>
                  <li>Сопоставление слов с транскрипцией</li>
                  <li>Проверка правил чтения</li>
                  <li>Мгновенная обратная связь</li>
                </ul>
                <Link className="secondary-button" to="/practice">Начать практику</Link>
              </div>
            </div>

            <div className="step-detailed">
              <div className="step-number-large">3</div>
              <div className="step-content">
                <h3>Тренируйтесь с ИИ</h3>
                <p>
                  Используйте ИИ-тренажер для оценки вашего произношения:
                </p>
                <ul>
                  <li>Произнесите предложенную фразу</li>
                  <li>Получите оценку от 0 до 10</li>
                  <li>Прочитайте персональные рекомендации</li>
                  <li>Повторяйте до достижения идеального результата</li>
                </ul>
                <Link className="secondary-button" to="/ai">Запустить ИИ-тренажер</Link>
              </div>
            </div>
          </div>

          <section className="content-section">
            <h2>Технология распознавания речи</h2>
            <p>
              Наш ИИ-тренажер использует Google Gemini API для анализа вашего произношения. 
              Система оценивает четкость, интонацию, ритм и правильность произношения звуков, 
              предоставляя детальную обратную связь.
            </p>
          </section>

          <section className="content-section">
            <h2>Советы для эффективного обучения</h2>
            <ul className="tips-list">
              <li>Занимайтесь регулярно — даже 15 минут в день дают результат</li>
              <li>Начинайте с теории, затем переходите к практике</li>
              <li>Используйте наушники для лучшего качества записи</li>
              <li>Повторяйте упражнения до уверенного результата</li>
              <li>Обращайте внимание на рекомендации ИИ</li>
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
