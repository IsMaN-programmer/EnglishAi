import React from "react";
import { Link } from "react-router-dom";

export function PhonemesPage() {
  return (
    <main>
      <section className="content-page">
        <div className="page-header">
          <h1>Справочник звуков</h1>
          <p className="lead">Полный список английских фонем с примерами</p>
        </div>

        <div className="page-content">
          <section className="content-section">
            <h2>44 звука английского языка</h2>
            <p>
              Английский язык содержит 44 фонемы (звука), которые делятся на гласные и согласные.
              Подробную информацию о каждом звуке вы можете найти в разделе "Теория".
            </p>
          </section>

          <section className="content-section">
            <h2>Гласные звуки (20)</h2>
            <div className="phoneme-categories">
              <div className="phoneme-category">
                <h3>Короткие гласные (7)</h3>
                <p>/ɪ/ /e/ /æ/ /ʌ/ /ɒ/ /ʊ/ /ə/</p>
              </div>
              
              <div className="phoneme-category">
                <h3>Долгие гласные (5)</h3>
                <p>/iː/ /ɑː/ /ɔː/ /uː/ /ɜː/</p>
              </div>
              
              <div className="phoneme-category">
                <h3>Дифтонги (8)</h3>
                <p>/eɪ/ /aɪ/ /ɔɪ/ /aʊ/ /əʊ/ /ɪə/ /eə/ /ʊə/</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h2>Согласные звуки (24)</h2>
            <div className="phoneme-categories">
              <div className="phoneme-category">
                <h3>Взрывные (6)</h3>
                <p>/p/ /b/ /t/ /d/ /k/ /g/</p>
              </div>
              
              <div className="phoneme-category">
                <h3>Фрикативные (9)</h3>
                <p>/f/ /v/ /θ/ /ð/ /s/ /z/ /ʃ/ /ʒ/ /h/</p>
              </div>
              
              <div className="phoneme-category">
                <h3>Аффрикаты (2)</h3>
                <p>/tʃ/ /dʒ/</p>
              </div>
              
              <div className="phoneme-category">
                <h3>Носовые (3)</h3>
                <p>/m/ /n/ /ŋ/</p>
              </div>
              
              <div className="phoneme-category">
                <h3>Аппроксиманты (4)</h3>
                <p>/l/ /r/ /w/ /j/</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h2>Изучите подробнее</h2>
            <p>
              Для детального изучения каждого звука с аудио-примерами и правилами чтения 
              перейдите в раздел "Теория".
            </p>
            <div className="page-actions">
              <Link className="primary-button" to="/theory">Перейти к теории</Link>
              <Link className="ghost-button" to="/practice">Начать практику</Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
