import React from 'react'
import { View } from 'react-native'
import AdminCard from './AdminCard'
import { globalStyles } from '../../styles/globalStyles'

const DashboardStats = ({ stats }) => {
  return (
    <View style={globalStyles.statsContainer}>
      {stats.map((item, index) => (
        <AdminCard key={index} title={item.title} count={item.count} />
      ))}
    </View>
  )
}

export default DashboardStats
