import React from 'react'
import { View, Text, TouchableOpacity, Platform, StatusBar } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles } from '../../styles/globalStyles'

const Header = ({ title, onLogout, rightAction }) => {
  const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0

  return (
    <View style={[globalStyles.headerContainer, { paddingTop: statusBarHeight + 10 }]}>
      <Text style={globalStyles.headerTitle}>{title}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {/* Custom Right Action (e.g. Kelola Mahasiswa) */}
        {rightAction}

        {onLogout && (
          <TouchableOpacity onPress={onLogout} style={{ marginLeft: 15 }}>
            <Ionicons name="log-out-outline" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

export default Header
