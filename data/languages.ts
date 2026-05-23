import type { Language, LanguageCode } from "@/types/learning";

export const languages: Language[] = [
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flag: "https://flagcdn.com/w160/es.png",
    description: "Spoken by over 500 million people worldwide.",
    learners: "28.4M",
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    flag: "https://flagcdn.com/w160/fr.png",
    description: "The language of art, cuisine, and diplomacy.",
    learners: "19.4M",
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    flag: "https://flagcdn.com/w160/jp.png",
    description: "Unlock anime, manga, and life in Japan.",
    learners: "12.7M",
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    flag: "https://flagcdn.com/w160/de.png",
    description: "The most spoken native language in the European Union.",
    learners: "8.1M",
  },
];

export function getLanguage(code: LanguageCode): Language | undefined {
  return languages.find((language) => language.code === code);
}
