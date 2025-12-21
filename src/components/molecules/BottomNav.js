import React from 'react'
import { View, TouchableOpacity, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation, useRoute } from '@react-navigation/native'
import { globalStyles } from '../../styles/globalStyles'
import { session } from '../../lib/session'

export default function BottomNav() {
  const navigation = useNavigation()
  const route = useRoute()

  const isAdmin = session.role === 'admin' || route.name.includes('Admin')

  const navItems = isAdmin
    ? [
      { name: 'Home', icon: 'home-outline', route: 'DashboardAdmin' },
      { name: 'Mhs', icon: 'people-outline', route: 'ManageStudents' },
      { name: 'QR', icon: 'qr-code', route: 'QrScanner', isCenter: true },
      { name: 'Acara', icon: 'add-circle-outline', route: 'TambahAcara' },
      { name: 'Profile', icon: 'person-outline', route: 'ProfileAdmin' },
    ]
    : [
      { name: 'Home', icon: 'home-outline', route: 'DashboardUser' },
      { name: 'Scan', icon: 'qr-code', route: 'QrScanner', isCenter: true },
      { name: 'Profile', icon: 'person-outline', route: 'ProfileUser' },
    ]

  return (
    <View style={globalStyles.bottomNav}>
      {navItems.map((item, index) => {
        const isActive = route.name === item.route

        if (item.isCenter) {
          return (
            <TouchableOpacity
              key={index}
              style={globalStyles.navCenterBtn}
              onPress={() => {
                if (item.route === 'QrScanner') {
                  navigation.navigate('QrScanner', { role: isAdmin ? 'admin' : 'user' })
                } else {
                  navigation.navigate(item.route)
                }
              }}
            >
              <Ionicons name={item.icon} size={30} color="white" />
            </TouchableOpacity>
          )
        }

        return (
          <TouchableOpacity
            key={index}
            style={globalStyles.navItem}
            onPress={() => {
              if (item.route === 'QrScanner') {
                navigation.navigate('QrScanner', { role: isAdmin ? 'admin' : 'user' })
              } else {
                navigation.navigate(item.route)
              }
            }}
          >
            <Ionicons
              name={item.icon}
              size={24}
              color={isActive ? '#60A5FA' : '#94A3B8'}
            />
            <Text style={isActive ? globalStyles.navTextActive : globalStyles.navText}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
