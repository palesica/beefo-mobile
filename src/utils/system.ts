import { Language } from "types";

export const getSystemLanguage = (): Language => {
  const deviceLang = (typeof navigator !== "undefined" ? navigator.language : undefined);
  if (deviceLang) {
    if (deviceLang.startsWith('ru')) return Language.RUSSIAN;
    else if (deviceLang.startsWith('es')) return Language.SPANISH;
    else return Language.ENGLISH;
  } else {
    return Language.ENGLISH;
  }
};