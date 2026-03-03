import { StackNavigationProp } from '@react-navigation/stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

// Типы для параметров экранов
export type RootStackParamList = {
  MainStack: undefined;
  Thread: { id: string };
};

export type MainTabParamList = {
  Feed: undefined;
  Replies: undefined;
  Profile: undefined;
  Subscription: undefined;
};

// Типы для навигации
export type RootStackNavigationProp = StackNavigationProp<RootStackParamList>;
export type MainTabNavigationProp = BottomTabNavigationProp<MainTabParamList>; 