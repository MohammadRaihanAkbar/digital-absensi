import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, Alert } from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import { supabase } from '../lib/supabase'
import QRCode from 'react-native-qrcode-svg'

export default function QrGenerator({ route, navigation }) {
  const event = route.params?.event
  const [token, setToken] = useState(null)
  const [expiredAt, setExpiredAt] = useState(null)

  useEffect(() => {
    if (!event) {
      Alert.alert('Error', 'Event tidak ditemukan')
      navigation.goBack()
      return
    }
    generateQr()
  }, [])

  const generateQr = async () => {
    try {
      const qrToken = `${event.id}-${Date.now()}`

      const { data, error } = await supabase
        .from('qr_sessions')
        .insert({
          event_id: event.id,
          token: qrToken,
        })
        .select('token, expired_at')
        .single()

      if (error) throw error

      setToken(data.token)
      setExpiredAt(data.expired_at)
    } catch (e) {
      Alert.alert('Gagal', e.message)
    }
  }

  return (
    <View style={globalStyles.centerContainer}>
      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>QR Absensi</Text>
        <Text style={globalStyles.subtitle}>{event.title}</Text>

        {token && <QRCode value={token} size={220} />}

        {expiredAt && (
          <Text style={globalStyles.detailValue}>
            Berlaku sampai:{'\n'}
            {new Date(expiredAt).toLocaleString()}
          </Text>
        )}

        <TouchableOpacity
          style={[globalStyles.button, globalStyles.mt20]}
          onPress={generateQr}
        >
          <Text style={globalStyles.buttonText}>Generate Ulang</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, globalStyles.buttonSecondary]}
          onPress={() => navigation.goBack()}
        >
          <Text style={globalStyles.buttonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
