import { Language } from "types";

export const extractJSON = (text: string) => {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;

  const jsonString = text.slice(start, end + 1);
  try {
    return JSON.parse(jsonString);
  } catch {
    return null;
  }
}

export const getLangPrettified = (lang: Language): string => {
  return lang.slice(0, 2);
}