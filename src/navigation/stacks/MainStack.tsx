import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feed, Replies } from 'screens';
import { NavigationBar } from '../NavigationBar';
import { observer } from 'mobx-react-lite';
import { AuthService } from 'store';
import { ProfileStack } from './ProfileStack';
import { AuthStack } from './AuthStack';

const Tab = createBottomTabNavigator();

export const MainStack = observer(() => {
  return (
    <>
      <Tab.Navigator
        screenOptions={{
          tabBarShowLabel: false,
          headerShown: false
        }}
        tabBar={NavigationBar}
      >
        <Tab.Screen 
          name="Feed" 
          component={Feed}
        />
        <Tab.Screen 
          name="Replies" 
          component={Replies}
        />
        <Tab.Screen 
          name="Profile" 
          component={AuthService.currentUser ? ProfileStack : AuthStack}
        />
      </Tab.Navigator>
    </>
  );
});