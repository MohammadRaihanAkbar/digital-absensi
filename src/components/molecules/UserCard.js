import React from 'react'
import { View, Text } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'

const UserCard = ({ name, role }) => {
  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.cardTitle}>{name}</Text>
      <Text style={globalStyles.cardSubtitle}>{role}</Text>
    </View>
  )
}

export default UserCard
