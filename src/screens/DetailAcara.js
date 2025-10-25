import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { globalStyles } from '../styles/globalStyles'

export default function DetailAcara({ route, navigation }) {
  const { acara } = route.params

  return (
    <View style={globalStyles.centerContainer}>
      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>{acara.title}</Text>
        <Text style={globalStyles.subtitle}>{acara.date}</Text>
        <Text style={globalStyles.subtitle}>{acara.lokasi}</Text>
        <Text style={[globalStyles.cardCount, { marginVertical: 10 }]}>
          {acara.pemateri}
        </Text>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => navigation.navigate('QrGenerator', { acara })}
        >
          <Text style={globalStyles.buttonText}>Generate QR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { backgroundColor: '#2563EB', marginTop: 10 }]}
          onPress={() => navigation.navigate('TambahAcara', { editData: acara })}
        >
          <Text style={globalStyles.buttonText}>Edit Acara</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { backgroundColor: '#64748B', marginTop: 10 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={globalStyles.buttonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
