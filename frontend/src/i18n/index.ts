// UI-Texte nur über Schlüssel (01 §6). Weitere Sprachen ab Phase 6.
import de from './de.json';

export type TextKey = keyof typeof de;

const texts: Record<string, Record<string, string>> = { de };
let language = 'de';

export function setLanguage(lang: string): void {
  if (texts[lang]) language = lang;
}

export function t(key: TextKey): string {
  return texts[language]?.[key] ?? texts.de[key] ?? key;
}
