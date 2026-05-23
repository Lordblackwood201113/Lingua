import type { LanguageCode, Unit } from "@/types/learning";

export const units: Unit[] = [
  // Spanish
  {
    id: "es-basics",
    languageCode: "es",
    order: 1,
    title: "Basics",
    description: "Your first words in Spanish.",
    icon: "👋",
    color: "#F59E0B",
  },
  {
    id: "es-greetings",
    languageCode: "es",
    order: 2,
    title: "Greetings",
    description: "Say hello, goodbye, and introduce yourself.",
    icon: "🤝",
    color: "#10B981",
  },
  {
    id: "es-food",
    languageCode: "es",
    order: 3,
    title: "Food & Drink",
    description: "Order at a café and talk about meals.",
    icon: "🥘",
    color: "#EF4444",
  },

  // French
  {
    id: "fr-basics",
    languageCode: "fr",
    order: 1,
    title: "Basics",
    description: "Your first words in French.",
    icon: "👋",
    color: "#3B82F6",
  },
  {
    id: "fr-greetings",
    languageCode: "fr",
    order: 2,
    title: "Greetings",
    description: "Polite hellos and introductions.",
    icon: "🤝",
    color: "#8B5CF6",
  },

  // Japanese
  {
    id: "ja-basics",
    languageCode: "ja",
    order: 1,
    title: "Basics",
    description: "Your first words in Japanese.",
    icon: "👋",
    color: "#EC4899",
  },
];

export function getUnitsForLanguage(code: LanguageCode): Unit[] {
  return units
    .filter((unit) => unit.languageCode === code)
    .sort((a, b) => a.order - b.order);
}

export function getUnit(id: string): Unit | undefined {
  return units.find((unit) => unit.id === id);
}
