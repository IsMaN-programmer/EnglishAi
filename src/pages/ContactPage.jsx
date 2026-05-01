import React from "react";

export function ContactPage() {
  return (
    <main>
      <section className="content-page">
        <div className="page-header">
          <h1>Связаться с нами</h1>
          <p className="lead">Мы всегда рады вашим вопросам и предложениям</p>
        </div>

        <div className="page-content">
          <section className="content-section">
            <h2>Напишите нам</h2>
            <p>
              Если у вас есть вопросы, предложения или вы нашли ошибку, пожалуйста, свяжитесь с нами. 
              Мы ответим в течение 24 часов.
            </p>
          </section>

          <div className="contact-form">
            <form>
              <div className="form-group">
                <label htmlFor="name">Ваше имя</label>
                <input type="text" id="name" name="name" placeholder="Иван Иванов" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="ivan@example.com" required />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Тема</label>
                <select id="subject" name="subject" required>
                  <option value="">Выберите тему</option>
                  <option value="question">Вопрос</option>
                  <option value="suggestion">Предложение</option>
                  <option value="bug">Сообщить об ошибке</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Сообщение</label>
                <textarea id="message" name="message" rows="6" placeholder="Ваше сообщение..." required></textarea>
              </div>

              <button type="submit" className="primary-button">Отправить сообщение</button>
            </form>
          </div>

          <section className="content-section">
            <h2>Другие способы связи</h2>
            <div className="contact-methods">
              <div className="contact-method">
                <h3>Email</h3>
                <p>support@phoneticslab.com</p>
              </div>
              <div className="contact-method">
                <h3>GitHub</h3>
                <p>github.com/phoneticslab</p>
              </div>
              <div className="contact-method">
                <h3>Twitter</h3>
                <p>@phoneticslab</p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
