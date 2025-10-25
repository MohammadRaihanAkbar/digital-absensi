// App.js
import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './app.web.css';


export default function App() {
  // role: null (belum login), 'admin', 'user'
  const [role, setRole] = useState(null);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <AppNavigator role={role} setRole={setRole} />
    </SafeAreaProvider>
  );
}
