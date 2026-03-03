import { LogoExtended } from "components";
import React from "react";
import { useColorScheme, View } from "react-native";

export const SplashScreen = () => {
  const colorScheme = useColorScheme();

  return (
    <View className="flex-1 justify-center items-center bg-white dark:bg-gray-950">
      <LogoExtended color={colorScheme === "dark" ? "#fff" : "#000"} />
    </View>
  );
};  