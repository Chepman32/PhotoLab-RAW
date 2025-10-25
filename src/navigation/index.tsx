/**
 * Navigation Configuration
 * React Navigation setup with native stack and bottom tabs
 */

import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';

// Screens
import SplashScreen from '../screens/SplashScreen';
import LibraryScreen from '../screens/LibraryScreen';
import EditorScreen from '../screens/EditorScreen';
import PresetsScreen from '../screens/PresetsScreen';
import BatchScreen from '../screens/BatchScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Types
import {RootStackParamList, MainTabParamList} from '@types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Main Tab Navigator
 */
const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999999',
      }}>
      <Tab.Screen
        name="Library"
        component={LibraryScreen}
        options={{
          tabBarLabel: 'Library',
          tabBarIcon: () => null, // Icon would go here
        }}
      />
      <Tab.Screen
        name="Presets"
        component={PresetsScreen}
        options={{
          tabBarLabel: 'Presets',
          tabBarIcon: () => null,
        }}
      />
      <Tab.Screen
        name="Batch"
        component={BatchScreen}
        options={{
          tabBarLabel: 'Batch',
          tabBarIcon: () => null,
        }}
      />
    </Tab.Navigator>
  );
};

/**
 * Root Stack Navigator
 */
export const RootNavigator: React.FC<{showSplash: boolean; onSplashFinish: () => void}> = ({
  showSplash,
  onSplashFinish,
}) => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {showSplash ? (
          <Stack.Screen name="Splash">
            {() => <SplashScreen onFinish={onSplashFinish} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen
              name="Editor"
              component={EditorScreen}
              options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen name="Settings" component={SettingsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
