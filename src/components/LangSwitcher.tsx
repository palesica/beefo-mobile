import { Text, TouchableOpacity, View } from "react-native";
import { useSettings } from "hooks";
import { useBottomSheet } from "context";
import { memo } from "react";
import { supportedLangsNames } from "const";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { Feather } from '@expo/vector-icons';

export const LangSwitcher = () => {
  const { t } = useTranslation();
  const { lang = 'en-US', setLang } = useSettings();
  const { openBottomSheet, closeBottomSheet } = useBottomSheet();

  const Content = memo(() => (
    <View className="flex-col gap-3">
      <View className="flex-row items-center flex-wrap gap-3">
        {
          Object.entries(supportedLangsNames).map(([key, name]) => (
            <TouchableOpacity
              key={key}
              onPress={() => handleSelect(key as any)}
              className={clsx(
                "flex-1 basis-[calc(50%-6px)] items-center gap-2 justify-center border border-gray-300 dark:border-gray-600/90 rounded-3xl pl-3 pr-4 py-3", 
                lang === key && "bg-gray-950/10 dark:bg-neutral-100/20"
              )}
            >
              <View className="flex-row items-center gap-2">
                <Text className="dark:text-neutral-100 font-medium">{name}</Text>
              </View>
            </TouchableOpacity>
          ))
        }
      </View>
    </View>
  ));
  
  const handleOpenBottomSheet = () => {
    openBottomSheet(<Content />, {
      title: t("langSwitcher.title"),
      snapPoints: ["50%", "70%"],
    });
  };

  const handleSelect = (lang: string) => {
    setLang(lang as any);
    closeBottomSheet();
  };

  return (
    <TouchableOpacity 
      onPress={handleOpenBottomSheet} 
      className="flex-row items-center gap-2"
    >
      <Text className="text-gray-950 dark:text-white uppercase font-medium text-lg">{lang.slice(0, 2).toUpperCase()}</Text>
      <Feather name="globe" size={20} className="text-gray-950 dark:text-white" />
    </TouchableOpacity>
  );
};