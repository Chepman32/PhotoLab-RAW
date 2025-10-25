/**
 * PhotoLab RAW - Main Application
 * Entry point for the offline RAW photo processor
 */

import React, {useEffect, useState} from 'react';
import {StatusBar, LogBox} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

// Navigation
import {RootNavigator} from './src/navigation';

// Services & Stores
import {initMockDatabase} from './src/database';
import {useLibraryStore} from './src/store';
import {useIAPInit} from './src/services/iap';
import {mockDB} from './src/database';

// Suppress warnings in development
LogBox.ignoreLogs(['Non-serializable values were found in the navigation state']);

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const setAssets = useLibraryStore(state => state.setAssets);

  // Initialize IAP
  useIAPInit();

  // Initialize app
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Initialize mock database
        initMockDatabase();

        // Load assets into store
        const assets = mockDB.assets.getAll();
        setAssets(assets);

        console.log(`PhotoLab RAW initialized: ${assets.length} assets loaded`);
        setIsReady(true);
      } catch (error) {
        console.error('Failed to initialize app:', error);
        setIsReady(true); // Still allow app to start
      }
    };

    initializeApp();
  }, [setAssets]);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  if (!isReady) {
    return null; // Or a loading screen
  }

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <RootNavigator showSplash={showSplash} onSplashFinish={handleSplashFinish} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
