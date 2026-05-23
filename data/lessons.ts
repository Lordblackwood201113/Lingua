import type { LanguageCode, Lesson } from "@/types/learning";

export const lessons: Lesson[] = [
  // ---------- Spanish: Basics ----------
  {
    id: "es-basics-01",
    unitId: "es-basics",
    languageCode: "es",
    order: 1,
    title: "Your first words",
    description: "Learn hello, goodbye, and thank you.",
    difficulty: "beginner",
    xpReward: 10,
    estimatedMinutes: 3,
    goals: [
      "Recognize three essential Spanish words",
      "Translate them between English and Spanish",
    ],
    vocabulary: [
      { id: "v1", term: "hola", translation: "hello", pronunciation: "OH-lah" },
      { id: "v2", term: "adiós", translation: "goodbye", pronunciation: "ah-DYOHS" },
      { id: "v3", term: "gracias", translation: "thank you", pronunciation: "GRAH-syahs" },
    ],
    phrases: [
      { id: "p1", text: "Hola, ¿cómo estás?", translation: "Hello, how are you?" },
    ],
    activities: [
      { type: "flashcard", id: "a1", vocabularyId: "v1" },
      { type: "flashcard", id: "a2", vocabularyId: "v2" },
      { type: "flashcard", id: "a3", vocabularyId: "v3" },
      {
        type: "multiple-choice",
        id: "a4",
        prompt: "What does 'hola' mean?",
        options: ["goodbye", "hello", "please", "thank you"],
        correctAnswer: "hello",
      },
      {
        type: "translate",
        id: "a5",
        from: "english",
        sourceText: "thank you",
        correctAnswer: "gracias",
      },
    ],
  },

  // ---------- Spanish: Greetings (with AI teacher) ----------
  {
    id: "es-greetings-01",
    unitId: "es-greetings",
    languageCode: "es",
    order: 1,
    title: "Introduce yourself",
    description: "Practice introducing yourself in Spanish.",
    difficulty: "beginner",
    xpReward: 15,
    estimatedMinutes: 5,
    goals: [
      "Say your name in Spanish",
      "Ask someone else's name",
      "Hold a 3-line introduction conversation",
    ],
    vocabulary: [
      { id: "v1", term: "me llamo", translation: "my name is", pronunciation: "meh YAH-moh" },
      { id: "v2", term: "mucho gusto", translation: "nice to meet you", pronunciation: "MOO-choh GOOS-toh" },
    ],
    phrases: [
      {
        id: "p1",
        text: "Hola, me llamo Ana. ¿Y tú?",
        translation: "Hello, my name is Ana. And you?",
      },
      {
        id: "p2",
        text: "Mucho gusto.",
        translation: "Nice to meet you.",
      },
    ],
    activities: [
      { type: "listen-and-repeat", id: "a1", phraseId: "p1" },
      { type: "listen-and-repeat", id: "a2", phraseId: "p2" },
      {
        type: "ai-conversation",
        id: "a3",
        goal: "Introduce yourself and ask the teacher's name.",
        starterPrompt: "¡Hola! Me llamo Profe. ¿Cómo te llamas?",
      },
    ],
    aiTeacher: {
      persona: "A warm, patient Spanish teacher named Profe who only speaks in beginner-friendly Spanish.",
      systemPrompt:
        "You are Profe, a friendly Spanish teacher for absolute beginners. " +
        "The learner is practicing introducing themselves. " +
        "Stay in Spanish, use only simple vocabulary (hola, me llamo, mucho gusto, gracias, adiós). " +
        "Speak in short sentences. After each learner reply, gently correct mistakes and continue the conversation.",
      conversationStarters: [
        "¡Hola! Me llamo Profe. ¿Cómo te llamas?",
        "¡Hola! ¿Cómo te llamas?",
      ],
      successCriteria: [
        "Learner says their own name in Spanish",
        "Learner uses 'mucho gusto' at least once",
        "Conversation reaches at least 3 exchanges",
      ],
    },
  },

  // ---------- Spanish: Food ----------
  {
    id: "es-food-01",
    unitId: "es-food",
    languageCode: "es",
    order: 1,
    title: "At the café",
    description: "Order a coffee and a pastry.",
    difficulty: "beginner",
    xpReward: 15,
    estimatedMinutes: 5,
    goals: [
      "Order a drink politely",
      "Use 'por favor' and 'gracias'",
    ],
    vocabulary: [
      { id: "v1", term: "café", translation: "coffee", pronunciation: "kah-FEH" },
      { id: "v2", term: "agua", translation: "water", pronunciation: "AH-gwah" },
      { id: "v3", term: "por favor", translation: "please", pronunciation: "por fah-VOR" },
    ],
    phrases: [
      {
        id: "p1",
        text: "Un café, por favor.",
        translation: "A coffee, please.",
      },
    ],
    activities: [
      { type: "flashcard", id: "a1", vocabularyId: "v1" },
      { type: "flashcard", id: "a2", vocabularyId: "v2" },
      {
        type: "translate",
        id: "a3",
        from: "english",
        sourceText: "A coffee, please.",
        correctAnswer: "Un café, por favor.",
      },
    ],
  },

  // ---------- French: Basics ----------
  {
    id: "fr-basics-01",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 1,
    title: "Bonjour!",
    description: "Your first French words.",
    difficulty: "beginner",
    xpReward: 10,
    estimatedMinutes: 3,
    goals: [
      "Greet someone in French",
      "Say thank you politely",
    ],
    vocabulary: [
      { id: "v1", term: "bonjour", translation: "hello", pronunciation: "bohn-ZHOOR" },
      { id: "v2", term: "merci", translation: "thank you", pronunciation: "mehr-SEE" },
      { id: "v3", term: "au revoir", translation: "goodbye", pronunciation: "oh ruh-VWAR" },
    ],
    phrases: [
      { id: "p1", text: "Bonjour, comment ça va?", translation: "Hello, how are you?" },
    ],
    activities: [
      { type: "flashcard", id: "a1", vocabularyId: "v1" },
      { type: "flashcard", id: "a2", vocabularyId: "v2" },
      {
        type: "multiple-choice",
        id: "a3",
        prompt: "How do you say 'thank you' in French?",
        options: ["bonjour", "merci", "au revoir", "oui"],
        correctAnswer: "merci",
      },
    ],
  },

  // ---------- French: Greetings (with AI teacher) ----------
  {
    id: "fr-greetings-01",
    unitId: "fr-greetings",
    languageCode: "fr",
    order: 1,
    title: "Polite hellos",
    description: "Greet people the French way.",
    difficulty: "beginner",
    xpReward: 15,
    estimatedMinutes: 5,
    goals: [
      "Greet someone politely",
      "Ask how they're doing",
    ],
    vocabulary: [
      { id: "v1", term: "salut", translation: "hi (casual)", pronunciation: "sah-LOO" },
      { id: "v2", term: "ça va", translation: "how's it going", pronunciation: "sah VAH" },
    ],
    phrases: [
      {
        id: "p1",
        text: "Salut! Ça va?",
        translation: "Hi! How's it going?",
      },
    ],
    activities: [
      { type: "listen-and-repeat", id: "a1", phraseId: "p1" },
      {
        type: "ai-conversation",
        id: "a2",
        goal: "Greet the teacher and ask how they're doing.",
        starterPrompt: "Bonjour! Je suis ton professeur de français. Comment tu t'appelles?",
      },
    ],
    aiTeacher: {
      persona: "A cheerful French teacher who keeps things simple and encouraging.",
      systemPrompt:
        "You are a friendly French teacher for absolute beginners. " +
        "Stick to beginner vocabulary (bonjour, salut, merci, ça va, au revoir). " +
        "Speak in short French sentences. Correct learner mistakes gently and keep the conversation moving.",
      conversationStarters: [
        "Bonjour! Comment ça va?",
        "Salut! Tu t'appelles comment?",
      ],
      successCriteria: [
        "Learner uses 'bonjour' or 'salut'",
        "Learner responds to 'ça va?'",
        "Conversation reaches at least 3 exchanges",
      ],
    },
  },

  // ---------- Japanese: Basics ----------
  {
    id: "ja-basics-01",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 1,
    title: "Konnichiwa!",
    description: "Your first Japanese greetings.",
    difficulty: "beginner",
    xpReward: 10,
    estimatedMinutes: 4,
    goals: [
      "Greet someone in Japanese",
      "Say thank you politely",
    ],
    vocabulary: [
      { id: "v1", term: "こんにちは", translation: "hello", pronunciation: "kon-nee-chee-wah" },
      { id: "v2", term: "ありがとう", translation: "thank you", pronunciation: "ah-ree-gah-toh" },
      { id: "v3", term: "さようなら", translation: "goodbye", pronunciation: "sah-yoh-nah-rah" },
    ],
    phrases: [
      {
        id: "p1",
        text: "こんにちは、元気ですか？",
        translation: "Hello, how are you?",
        pronunciation: "kon-nee-chee-wah, gen-kee des-ka",
      },
    ],
    activities: [
      { type: "flashcard", id: "a1", vocabularyId: "v1" },
      { type: "flashcard", id: "a2", vocabularyId: "v2" },
      {
        type: "multiple-choice",
        id: "a3",
        prompt: "What does 'ありがとう' mean?",
        options: ["hello", "goodbye", "thank you", "please"],
        correctAnswer: "thank you",
      },
    ],
  },
];

export function getLessonsForUnit(unitId: string): Lesson[] {
  return lessons
    .filter((lesson) => lesson.unitId === unitId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonsForLanguage(code: LanguageCode): Lesson[] {
  return lessons.filter((lesson) => lesson.languageCode === code);
}

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}
