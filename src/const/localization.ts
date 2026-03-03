import { Language } from "types";

export const supportedLangsISOs: Record<Language, string> = {
  [Language.ENGLISH]: 'en-US',
  [Language.RUSSIAN]: 'ru-RU',
  [Language.SPANISH]: 'es-ES'
}

export const supportedLangsNames: Record<Language, string> = {
  [Language.ENGLISH]: '🇺🇸 English',
  [Language.RUSSIAN]: '🇷🇺 Русский',
  [Language.SPANISH]: '🇪🇸 Español'
}