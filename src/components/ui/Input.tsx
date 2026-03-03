import { View, TextInput, Text, TextInputProps } from "react-native";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
  disabled?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, error, className, disabled, ...props }) => {
  return (
    <View
      className={className}
      pointerEvents={disabled ? "none" : "auto"}
    >
      {label && (
        <Text
          className={"text-sm -mb-3 text-gray-500 dark:text-gray-400"}
        >
          {label}
        </Text>
      )}
      <View>
        <TextInput
          className={`
            h-14 text-lg px-0 bg-transparent border-b-2 border-gray-300 dark:border-gray-800 focus:border-gray-950 dark:focus:border-gray-400
            ${disabled
              ? "text-gray-400 dark:text-gray-300"
              : "text-gray-950 dark:text-white"}
            placeholder:${disabled
              ? "text-gray-300 dark:text-gray-600"
              : "text-gray-400 dark:text-gray-500"}
            ${error && !disabled ? "text-red-600 dark:text-red-400" : ""}
          `}
          editable={!disabled}
          {...props}
        />
      </View>
      {error && !disabled && (
        <Text className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</Text>
      )}
    </View>
  );
}; 