import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack'

// Screens
import SplashScreen from '../screens/SplashScreen'
import LoginScreen from '../screens/LoginScreen'
import DashboardAdmin from '../screens/DashboardAdmin'
import DashboardUser from '../screens/DashboardUser'
import QrGenerator from '../screens/QrGenerator'
import QrScanner from '../screens/QrScanner'
import DetailAcara from '../screens/DetailAcara'
import TambahAcara from '../screens/TambahAcara'
import EventDetail from '../screens/EventDetail' // ✅ tambahan untuk user lihat QR di detail

const Stack = createStackNavigator()

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
          gestureEnabled: true,
        }}
      >
        {/* Halaman umum */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Dashboard */}
        <Stack.Screen name="DashboardAdmin" component={DashboardAdmin} />
        <Stack.Screen name="DashboardUser" component={DashboardUser} />

        {/* QR */}
        <Stack.Screen name="QrGenerator" component={QrGenerator} />
        <Stack.Screen name="QrScanner" component={QrScanner} />

        {/* Acara */}
        <Stack.Screen name="DetailAcara" component={DetailAcara} />
        <Stack.Screen name="TambahAcara" component={TambahAcara} />
        <Stack.Screen name="EventDetail" component={EventDetail} /> 
      </Stack.Navigator>
    </NavigationContainer>
  )
}
