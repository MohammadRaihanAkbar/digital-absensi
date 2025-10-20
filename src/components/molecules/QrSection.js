import React from 'react'
import { View, TouchableOpacity, Text } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'

export default function QrSection({ onGenerate, onScan }) {
  return (
    <View style={globalStyles.glassBox}>
      <Text style={globalStyles.title}>QR Tools</Text>

      {/* ✅ Tampilkan hanya tombol yang dikirim props */}
      {onGenerate && (
        <TouchableOpacity
          style={[globalStyles.button, { marginVertical: 5 }]}
          onPress={onGenerate}
        >
          <Text style={globalStyles.buttonText}>Generate QR</Text>
        </TouchableOpacity>
      )}

      {onScan && (
        <TouchableOpacity
          style={[globalStyles.button, { marginVertical: 5 }]}
          onPress={onScan}
        >
          <Text style={globalStyles.buttonText}>Scan QR</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}
