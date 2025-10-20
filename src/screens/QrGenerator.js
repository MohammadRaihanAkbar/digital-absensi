import React, { useState, useEffect, useRef } from 'react'
import { View, TextInput, Text, Animated, TouchableOpacity } from 'react-native'
import QRCode from 'react-native-qrcode-svg'
import { globalStyles } from '../styles/globalStyles'

export default function QrGenerator({ route, navigation }) {
  const eventParam = route?.params?.event || null
  const [text, setText] = useState(eventParam ? `${eventParam.id}|${eventParam.title}` : '')
  const fadeAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start()
  }, [fadeAnim])

  const handleSave = () => {
    console.log('QR disimpan:', text)
    navigation.goBack()
  }

  return (
    <Animated.View style={[globalStyles.container, { opacity: fadeAnim }]}>
      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>QR Generator</Text>
        <Text style={globalStyles.subtitle}>
          Isi teks akan jadi isi QR (misal: id|title)
        </Text>

        <TextInput
          style={globalStyles.input}
          placeholder="Contoh: 1|Kajian Pekanan Mahasiswa"
          placeholderTextColor="#bbb"
          value={text}
          onChangeText={setText}
        />

        <View style={globalStyles.qrBox}>
          {text ? (
            <QRCode value={text} size={180} />
          ) : (
            <Text style={globalStyles.subtitle}>Isi teks untuk melihat QR</Text>
          )}
        </View>

        <TouchableOpacity
          style={[globalStyles.button, { marginTop: 25 }]}
          onPress={handleSave}
        >
          <Text style={globalStyles.buttonText}>Simpan QR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { backgroundColor: '#64748B', marginTop: 10 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={globalStyles.buttonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  )
}
