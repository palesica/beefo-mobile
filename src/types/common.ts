export enum Language {
  ENGLISH = 'en-US',
  SPANISH = 'es',
  RUSSIAN = 'ru-RU'
};

export type Theme = "light" | "dark" | "system";

export interface Entity<ID = string> {
  id: ID;
}