import { useContext } from "react";
import { TouchableOpacity } from "react-native";
import { SettingsContext } from "context";
import { FontAwesome5 } from "@expo/vector-icons";

export const ThemeSwitcher = () => {
  const { theme, setTheme } = useContext(SettingsContext);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      className="text-neutral-900 dark:text-neutral-100 text-2xl"
      accessibilityLabel="Переключить тему"
      accessibilityRole="button"
    >
      <FontAwesome5 name="adjust" size={20} className="text-gray-950 dark:text-white" />
    </TouchableOpacity>
  );
};