import React from "react";

export function FeedbackPage() {
  return (
    <main>
      <section className="content-page">
        <div className="page-header">
          <h1>Обратная связь</h1>
          <p className="lead">Помогите нам стать лучше</p>
        </div>

        <div className="page-content">
          <section className="content-section">
            <h2>Ваше мнение важно для нас</h2>
            <p>
              Мы постоянно работаем над улучшением Phonetics Lab. Ваши отзывы и предложения 
              помогают нам делать платформу лучше для всех пользователей.
            </p>
          </section>

          <div className="feedback-form">
            <form>
              <div className="form-group">
                <label htmlFor="rating">Общая оценка</label>
                <select id="rating" name="rating" required>
                  <option value="">Выберите оценку</option>
                  <option value="5">⭐⭐⭐⭐⭐ Отлично</option>
                  <option value="4">⭐⭐⭐⭐ Хорошо</option>
                  <option value="3">⭐⭐⭐ Нормально</option>
                  <option value="2">⭐⭐ Плохо</option>
                  <option value="1">⭐ Очень плохо</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="category">Категория</label>
                <select id="category" name="category" required>
                  <option value="">Выберите категорию</option>
                  <option value="theory">Теория</option>
                  <option value="practice">Практика</option>
                  <option value="ai">ИИ-тренажер</option>
                  <option value="design">Дизайн</option>
                  <option value="usability">Удобство использования</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="feedback">Ваш отзыв</label>
                <textarea 
                  id="feedback" 
                  name="feedback" 
                  rows="8" 
                  placeholder="Расскажите, что вам понравилось или что можно улучшить..."
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="email-optional">Email (необязательно)</label>
                <input 
                  type="email" 
                  id="email-optional" 
                  name="email" 
                  placeholder="Если хотите получить ответ"
                />
              </div>

              <button type="submit" className="primary-button">Отправить отзыв</button>
            </form>
          </div>

          <section className="content-section">
            <h2>Что мы уже улучшили благодаря вам</h2>
            <ul className="improvements-list">
              <li>Добавлены аудио-примеры для всех звуков</li>
              <li>Улучшена точность ИИ-оценки произношения</li>
              <li>Оптимизирована работа на мобильных устройствах</li>
              <li>Добавлены подробные объяснения в разделе теории</li>
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
