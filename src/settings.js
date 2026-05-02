export function defaultSettings() {
  return {
    socials: [
      { id: "1", platform: "github", url: "https://github.com", icon: "github" },
      { id: "2", platform: "twitter", url: "https://twitter.com", icon: "twitter" },
      { id: "3", platform: "linkedin", url: "https://linkedin.com", icon: "linkedin" }
    ],
    hero: {
      badge: "Interactive English Phonetics",
      title: "Веб-тренажер произношения\u00A0с голографическим ИИ",
      subtitle: "Изучайте английские звуки, транскрипцию и артикуляцию через живую визуализацию, тесты, аудиоволны и персональные рекомендации ИИ.",
    },
    about: {
      title: "Как это работает?",
      description: "Phonetics Lab — это интерактивная платформа для изучения английского произношения. Мы объединили теорию фонетики, практические упражнения и современные технологии ИИ для создания эффективного инструмента обучения.",
      step1title: "Изучите теорию",
      step1text: "Познакомьтесь с английскими звуками, транскрипцией и правилами чтения.",
      step2title: "Практикуйтесь",
      step2text: "Проходите интерактивные тесты и закрепляйте знания.",
      step3title: "Получайте обратную связь",
      step3text: "ИИ-тренажер оценит ваше произношение и даст рекомендации.",
    },
    cta: {
      title: "Готовы улучшить свое произношение?",
      subtitle: "Начните тренировку прямо сейчас и получите мгновенную обратную связь от ИИ",
    },
    footer: {
      about: "Интерактивный тренажер английского произношения с ИИ-оценкой и персональными рекомендациями.",
      copyright: "© 2026 Phonetics Lab. Все права защищены.",
      tagline: "Создано с ❤️ для изучающих фонетику",
    },
    pages: {
      theoryTitle: "Теория фонетики",
      theorySubtitle: "Алфавит, транскрипционные знаки, аудио-примеры и правила чтения букв.",
      practiceTitle: "Практика",
      practiceSubtitle: "10 вопросов на знание звуков, транскрипции и произношения. Ответьте на все и нажмите «Завершить».",
      aiTitle: "ИИ‑тренажёр произношения",
      aiSubtitle: "Выберите категорию и уровень, прослушайте фразу и повторите — ИИ оценит ваше произношение.",
    },
  };
}

export function getAdminSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("admin_settings"));
    if (saved) {
      // Migrate old socials format if necessary
      if (saved.socials && !Array.isArray(saved.socials)) {
        saved.socials = [
          { id: "1", platform: "github", url: saved.socials.github || "", icon: "github" },
          { id: "2", platform: "twitter", url: saved.socials.twitter || "", icon: "twitter" },
          { id: "3", platform: "linkedin", url: saved.socials.linkedin || "", icon: "linkedin" }
        ].filter(s => s.url);
      }
      // Merge with default to ensure no missing keys
      const def = defaultSettings();
      return {
        ...def,
        ...saved,
        hero: { ...def.hero, ...saved.hero },
        about: { ...def.about, ...saved.about },
        cta: { ...def.cta, ...saved.cta },
        footer: { ...def.footer, ...saved.footer },
        pages: { ...def.pages, ...saved.pages },
        socials: Array.isArray(saved.socials) ? saved.socials : def.socials
      };
    }
    return defaultSettings();
  } catch (e) {
    return defaultSettings();
  }
}

export function saveAdminSettings(settings) {
  localStorage.setItem("admin_settings", JSON.stringify(settings));
}
