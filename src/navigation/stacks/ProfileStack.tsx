import { FC } from 'react';
import {
  createNativeStackNavigator,
  NativeStackScreenProps
} from '@react-navigation/native-stack';
import { ProfileInfo, ProfileEdit, Subscriptions } from 'screens';

const Stack = createNativeStackNavigator();

export const ProfileStack: FC<NativeStackScreenProps<any>> = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false
    }}
  >
    <Stack.Screen
      name="ProfileInfo"
      component={ProfileInfo}
    />
    <Stack.Screen
      name="ProfileEdit"
      component={ProfileEdit}
    />
    <Stack.Screen
      name="Subscriptions"
      component={Subscriptions}
    />
  </Stack.Navigator>
);