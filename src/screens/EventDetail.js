import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import QRCode from 'react-native-qrcode-svg'
import { globalStyles } from '../styles/globalStyles'

export default function EventDetail({ route, navigation }) {
  const event = route.params.event
  const qrValue = `${event.id}|${event.title}`

  return (
    <View style={globalStyles.centerContainer}>
      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>{event.title}</Text>
        <Text style={globalStyles.subtitle}>Tanggal: {event.date}</Text>
        <Text style={globalStyles.subtitle}>Lokasi: {event.location}</Text>
        <Text style={globalStyles.subtitle}>Pemateri: {event.pemateri}</Text>

        <View style={{ marginTop: 20 }}>
          <QRCode value={qrValue} size={180} />
        </View>

        <TouchableOpacity
          style={[globalStyles.button, { marginTop: 25 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={globalStyles.buttonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
