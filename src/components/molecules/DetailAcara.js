import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import QRCode from 'react-native-qrcode-svg'

export default function DetailAcara({ route, navigation }) {
  const { acara } = route.params

  return (
    <View style={[globalStyles.container, { padding: 20 }]}>
      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>{acara.title}</Text>
        <Text style={globalStyles.subtitle}>{acara.date}</Text>
        <Text style={globalStyles.subtitle}>Lokasi: {acara.lokasi}</Text>
        <Text style={globalStyles.subtitle}>Pemateri: {acara.pemateri}</Text>
        <Text style={[globalStyles.subtitle, { marginVertical: 10 }]}>
          {acara.deskripsi}
        </Text>

        <View style={globalStyles.qrBox}>
          <QRCode value={acara.title + ' - ' + acara.date} size={160} />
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
