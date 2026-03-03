import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Thread } from 'components';
import { RootStackParamList } from 'types';
import { MainStack } from './stacks';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen 
          name="MainStack" 
          component={MainStack}
        />
        <Stack.Screen 
          name="Thread" 
          component={Thread}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};