/**
 * Core learning content types.
 *
 * All lesson content is hardcoded in `data/` for now (no database).
 * Keep these types small, flat, and easy to extend.
 */

export type LanguageCode = "es" | "fr" | "ja" | "de";

export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

/**
 * A supported language shown on the language selection screen.
 */
export type Language = {
  code: LanguageCode;
  name: string; // English name, e.g. "Spanish"
  nativeName: string; // e.g. "Español"
  flag: string; // flagcdn.com image URL, e.g. https://flagcdn.com/w160/es.png
  description: string; // short marketing line for selection screen
  learners: string; // display-ready learner count, e.g. "28.4M"
};

/**
 * A unit groups related lessons (e.g. "Basics", "Greetings", "Food").
 * Units belong to a single language and are ordered.
 */
export type Unit = {
  id: string; // globally unique, e.g. "es-basics"
  languageCode: LanguageCode;
  order: number; // display order within a language
  title: string; // e.g. "Basics"
  description: string; // 1-line summary
  icon: string; // emoji or icon name
  color: string; // hex used for the unit card accent
};

/**
 * A single vocabulary item — the smallest learnable piece of content.
 */
export type Vocabulary = {
  id: string; // unique within a lesson
  term: string; // word in the target language, e.g. "hola"
  translation: string; // English meaning
  pronunciation?: string; // optional phonetic guide, e.g. "OH-lah"
  exampleSentence?: string; // optional usage example
};

/**
 * A phrase is a short sentence the learner should be able to say.
 * Phrases are reused by audio / Vision Agent activities.
 */
export type Phrase = {
  id: string;
  text: string; // phrase in the target language
  translation: string;
  pronunciation?: string;
};

/**
 * Activities are the interactive pieces inside a lesson.
 * The `type` field discriminates which renderer the lesson screen uses.
 *
 * Keep this union small for now — add new activity types only when a
 * new feature actually needs one.
 */
export type Activity =
  | {
      type: "flashcard";
      id: string;
      vocabularyId: string; // references a Vocabulary.id in the same lesson
    }
  | {
      type: "multiple-choice";
      id: string;
      prompt: string; // question shown to the learner
      options: string[];
      correctAnswer: string; // must equal one of `options`
      explanation?: string;
    }
  | {
      type: "translate";
      id: string;
      from: "target" | "english"; // direction
      sourceText: string;
      correctAnswer: string;
    }
  | {
      type: "listen-and-repeat";
      id: string;
      phraseId: string; // references a Phrase.id in the same lesson
    }
  | {
      type: "ai-conversation";
      id: string;
      goal: string; // what the learner should accomplish in the chat
      starterPrompt: string; // first message from the AI teacher
    };

/**
 * AI teacher configuration used by audio / Vision Agent lessons.
 * Held inside each lesson so the agent has lesson-specific context
 * (vocabulary, goals, persona) when the session starts.
 */
export type AITeacherPrompt = {
  persona: string; // short description of the teacher's personality
  systemPrompt: string; // full prompt seed for the Vision Agent
  conversationStarters: string[]; // example openers the agent can use
  successCriteria: string[]; // what counts as the learner "passing"
};

/**
 * A lesson is the unit of work the learner completes for XP.
 * Lessons belong to a unit and are ordered within that unit.
 */
export type Lesson = {
  id: string; // globally unique, e.g. "es-basics-01"
  unitId: string; // references Unit.id
  languageCode: LanguageCode;
  order: number; // display order within a unit
  title: string; // e.g. "Say hello"
  description: string; // 1-2 line summary shown on the lesson card
  difficulty: DifficultyLevel;
  xpReward: number;
  estimatedMinutes: number;

  /** What the learner should be able to do after this lesson. */
  goals: string[];

  vocabulary: Vocabulary[];
  phrases: Phrase[];
  activities: Activity[];

  /** Optional — only present for lessons that use the Vision Agent. */
  aiTeacher?: AITeacherPrompt;
};
