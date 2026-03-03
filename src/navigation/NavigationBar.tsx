import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Octicons } from '@expo/vector-icons';

export const NavigationBar = ({ 
  state,
  navigation 
}: BottomTabBarProps) => {
  const getIconName = (routeName: string): keyof typeof Octicons.glyphMap => {
    switch (routeName) {
      case 'Feed':
        return 'home';
      case 'Replies':
        return 'heart';
      case 'Profile':
        return 'person';
      default:
        return 'home';
    }
  };

  return (
    <View className="flex-row bg-white dark:bg-gray-950 h-[60px]">
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            className="flex-1 items-center justify-center"
            onPress={onPress}
            activeOpacity={0.7}
          >
            <Octicons name={getIconName(route.name)} size={24} className={isFocused ? "text-gray-950 dark:text-white" : "text-gray-400 dark:text-gray-500"} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};