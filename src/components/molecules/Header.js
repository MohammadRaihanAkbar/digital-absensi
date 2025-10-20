import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import { Ionicons } from '@expo/vector-icons'

const Header = ({ title, onLogout }) => {
  return (
    <View style={globalStyles.headerContainer}>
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
