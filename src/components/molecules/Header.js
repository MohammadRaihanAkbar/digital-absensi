import React from 'react'
import { View, Text, TouchableOpacity, Platform, StatusBar } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles } from '../../styles/globalStyles'

const Header = ({ title, onLogout }) => {
  const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0

  return (
    <View style={[globalStyles.headerContainer, { paddingTop: statusBarHeight + 10 }]}>
      <Text style={globalStyles.headerTitle}>{title}</Text>
      {onLogout && (
        <TouchableOpacity onPress={onLogout}>
          <Ionicons name="log-out-outline" size={24} color="white" />
        </TouchableOpacity>
      )}
    </View>
  )
}

export default Header
