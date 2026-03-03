import { createContext, useEffect, useState, type ReactNode } from 'react';
import { Language, Theme } from 'types';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance, useColorScheme } from 'react-native';
import { getSystemLanguage, logger } from 'utils';

export interface SettingsContextType {
  lang: Language;
  nativeLang: Language;
  theme: Theme;
  commentsCheck: boolean;
  setLang: (language: Language) => void;
  setNativeLang: (language: Language) => void;
  setTheme: (theme: Theme) => void;
  setCommentsCheck: (check: boolean) => void;
}

export const SettingsContext = createContext<SettingsContextType>({
  lang: Language.ENGLISH,
  nativeLang: Language.RUSSIAN,
  theme: 'dark',
  commentsCheck: true,
  setLang: () => {},
  setNativeLang: () => {},
  setTheme: () => {},
  setCommentsCheck: () => {},
});

export function SettingsProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const colorScheme = useColorScheme();
  const [nativeLang, setNativeLang] = useState<Language>(Language.RUSSIAN);
  const [commentsCheck, setCommentsCheck] = useState<boolean>(true);

  // Инициализация из AsyncStorage
  useEffect(() => {
    const initializeSettings = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem('theme');
        const storedLang = await AsyncStorage.getItem('lang');
        const storedNativeLang = i18n.language || getSystemLanguage();
        const storedCommentsCheck = await AsyncStorage.getItem('commentsCheck');
        
        if (storedTheme) {
          handleTheme(storedTheme as Theme);
        }
        
        if (storedNativeLang) {
          handleNativeLang(storedNativeLang as Language);
        }

        if (storedLang) {
          handleLang(storedLang as Language);
        }
        
        if (storedCommentsCheck !== null) {
          handleCommentsCheck(storedCommentsCheck === 'true');
        }
      } catch (error) {
        logger.error('Error loading settings:', error);
      }
    };

    initializeSettings();
  }, []);

  const handleTheme = async (theme: Theme) => {
    try {
      await AsyncStorage.setItem('theme', theme);
      
      Appearance.setColorScheme(theme as any);
    } catch (error) {
      logger.error('Error saving theme:', error);
    }
  };

  const handleLang = async (lang: Language) => {
    i18n.changeLanguage(lang);
    await AsyncStorage.setItem('lang', lang);
  };

  const handleNativeLang = async (lang: Language) => {
    setNativeLang(lang);
    await AsyncStorage.setItem('nativeLang', lang);
  };

  const handleCommentsCheck = async (check: boolean) => {
    try {
      await AsyncStorage.setItem('commentsCheck', check.toString());
      setCommentsCheck(check);
    } catch (error) {
      logger.error('Error saving comments check:', error);
    }
  };

  return (
    <SettingsContext.Provider value={{
      lang: i18n.language as Language,
      nativeLang,
      theme: colorScheme as Theme,
      commentsCheck,
      setLang: handleLang,
      setNativeLang: handleNativeLang,
      setTheme: handleTheme,
      setCommentsCheck: handleCommentsCheck
    }}>
      {children}
    </SettingsContext.Provider>
  );
}