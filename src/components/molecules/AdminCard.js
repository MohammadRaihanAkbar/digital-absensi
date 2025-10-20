import React from 'react'
import { View, Text } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'

const AdminCard = ({ title, count }) => {
  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.cardTitle}>{title}</Text>
      <Text style={globalStyles.cardCount}>{count}</Text>
    </View>
  )
}

export default AdminCard
