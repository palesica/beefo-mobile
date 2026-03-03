import React, { ReactNode } from "react";
import { TouchableOpacity, Text, ActivityIndicator, GestureResponderEvent } from "react-native";

type ButtonProps = {
  title: ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  textClassName?: string;
  variant?: "filled" | "outline" | "ghost";
  color?: string; // tailwind цвет, например bg-blue-600
  icon?: ReactNode;
};

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  className = "",
  textClassName = "",
  icon = null,
  variant = "filled"
}) => {
  // Определяем стили по варианту
  let baseButton =
    "flex flex-row min-h-12 min-w-[120px] rounded-xl items-center px-5 py-3";
  let baseText = "text-lg dark:text-white font-semibold";
  let variantButton = "";
  let variantText = "";

  switch (variant) {
    case "outline":
      variantButton = `bg-transparent border-2 border-gray-900}`;
      variantText = "text-gray-900";
      break;
    case "ghost":
      variantButton = "bg-transparent";
      variantText = "text-gray-900";
      break;
    case "filled":
    default:
      variantButton = "bg-gray-900 dark:bg-gray-700";
      variantText = "text-white";
      break;
  }

  return (
    <TouchableOpacity
      className={[
        baseButton,
        variantButton,
        disabled ? "opacity-60" : "active:opacity-80",
        className,
      ].join(" ")}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === "filled" ? "#fff" : undefined} />
      ) : (
        <>
          {icon}
          <Text className={[baseText, variantText, textClassName].join(" ")}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}; 