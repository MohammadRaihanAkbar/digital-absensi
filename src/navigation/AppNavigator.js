import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack'

// Screens
import SplashScreen from '../screens/SplashScreen'
import LoginScreen from '../screens/LoginScreen'
import DashboardAdmin from '../screens/admin/DashboardAdmin'
import DashboardUser from '../screens/mahasiswa/DashboardUser'
import QrGenerator from '../screens/admin/QrGenerator'
import QrScanner from '../screens/QrScanner'
import BuktiAbsen from '../screens/BuktiAbsen'
import DetailAcara from '../screens/admin/DetailAcara'
import TambahAcara from '../screens/admin/TambahAcara'
import EventDetail from '../screens/mahasiswa/EventDetail'
import ProfileUser from '../screens/mahasiswa/ProfileUser'
import ProfileAdmin from '../screens/admin/ProfileAdmin'
import ManageStudents from '../screens/admin/ManageStudents'
import FormStudent from '../screens/admin/FormStudent'
import EditAttendance from '../screens/admin/EditAttendance'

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
        <Stack.Screen name="BuktiAbsen" component={BuktiAbsen} />

        {/* Acara */}
        <Stack.Screen name="DetailAcara" component={DetailAcara} />
        <Stack.Screen name="TambahAcara" component={TambahAcara} />
        <Stack.Screen name="EventDetail" component={EventDetail} />

        {/* Profil */}
        <Stack.Screen name="ProfileUser" component={ProfileUser} />
        <Stack.Screen name="ProfileAdmin" component={ProfileAdmin} />

        {/* Kelola Mahasiswa */}
        <Stack.Screen name="ManageStudents" component={ManageStudents} />
        <Stack.Screen name="FormStudent" component={FormStudent} />
        <Stack.Screen name="EditAttendance" component={EditAttendance} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
