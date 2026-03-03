import { FC, PropsWithChildren } from 'react';
import { View } from 'react-native';
import { Header } from 'components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const MainLayout: FC<PropsWithChildren> = ({ children }) => {
  const insets = useSafeAreaInsets();

  return (
    <View className="relative">
      <Header />
      <View className="flex h-full flex-col bg-white dark:bg-gray-950" style={{ paddingBottom: insets.bottom + 140 }}>
        {children}
      </View>
    </View>
  );
};