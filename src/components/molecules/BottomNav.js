import React from 'react'
import { View, TouchableOpacity, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation, useRoute } from '@react-navigation/native'
import { globalStyles } from '../../styles/globalStyles'

export default function BottomNav() {
  const navigation = useNavigation()
  const route = useRoute()

  const isAdmin = route.name.includes('Admin')

  const navItems = isAdmin
    ? [
        { name: 'Dashboard', icon: 'home-outline', route: 'DashboardAdmin' },
        { name: 'QR', icon: 'qr-code-outline', route: 'QrScanner' },
        { name: 'Profile', icon: 'person-outline', route: 'ProfileAdmin' },
      ]
    : [
        { name: 'Dashboard', icon: 'home-outline', route: 'DashboardUser' },
        { name: 'QR', icon: 'qr-code-outline', route: 'QrScanner' },
        { name: 'Profile', icon: 'person-outline', route: 'ProfileUser' },
      ]

  return (
    <View style={globalStyles.bottomNav}>
      {navItems.map((item, index) => {
        const isActive = route.name === item.route
        return (
          <TouchableOpacity
            key={index}
            style={globalStyles.navItem}
            onPress={() => {
              if (item.route === 'QrScanner') {
                navigation.navigate('QrScanner', { role: isAdmin ? 'admin' : 'user' })
              } else {
                navigation.replace(item.route)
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
