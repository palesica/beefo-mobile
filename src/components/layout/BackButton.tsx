import { View, TouchableOpacity, Text } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useContext } from "react";
import { LayoutContext } from "context";

export const BackButton = () => {
  const navigation = useNavigation();
  const { title } = useContext(LayoutContext);

  return (
    <View className="flex-row items-center bg-white dark:bg-gray-950 border-b border-b-gray-600/10 dark:border-b-gray-100/20">
      <TouchableOpacity 
        onPress={() => navigation.goBack()}
        className="flex-row items-center p-4"
      >
        <Ionicons name="chevron-back" size={20} className="text-gray-950 dark:text-white" />
      </TouchableOpacity>
      <Text className="flex-1 text-gray-950 dark:text-neutral-100 text-lg font-bold text-center pr-[50px]">
        {title}
      </Text>
    </View>
  );
};