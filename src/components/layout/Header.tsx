import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { LangSwitcher } from 'components';
import { useContext } from 'react';
import { LayoutContext } from 'context';

export const Header = () => {
  const { t } = useTranslation();
  const { title } = useContext(LayoutContext);

  return (
    <View className="pt-9 px-4 pb-5 flex-row items-center justify-between bg-white dark:bg-gray-950">
      <Text className="text-3xl tracking-widest font-bold text-gray-950 dark:text-white">
        {t(title)}
      </Text>
      <View className="flex-row gap-3 items-center">
        <View className="bg-gray-700 py-0.5 px-2 rounded-full">
          <Text className="text-white text-xs">beta</Text>
        </View>
        <LangSwitcher />
      </View>
    </View>
  );
};