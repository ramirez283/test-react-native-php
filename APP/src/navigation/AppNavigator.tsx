import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { COURSE_DETAIL_TITLE, ROUTES } from '@/constants';
import type { RootStackParamList } from '@/types';

import { CourseDetailScreen } from '@/screens/CourseDetailScreen';
import { HomeScreen } from '@/screens/HomeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={ROUTES.HOME}
        screenOptions={{
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          component={HomeScreen}
          name={ROUTES.HOME}
          options={{
            title: 'Home',
          }}
        />
        <Stack.Screen
          component={CourseDetailScreen}
          name={ROUTES.COURSE_DETAIL}
          options={{
            title: COURSE_DETAIL_TITLE,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
