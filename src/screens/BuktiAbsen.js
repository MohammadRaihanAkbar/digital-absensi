import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'

export default function BuktiAbsen({ route, navigation }) {
  const { data } = route.params || {}

  return (
    <View style={[globalStyles.centerContainer, { paddingHorizontal: 20 }]}>
      <Header title="Bukti Absen" onLogout={() => navigation.replace('Login')} />

      <View style={globalStyles.glassBox}>
        <Ionicons name="checkmark-circle" size={80} color="#22C55E" style={styles.icon} />
        <Text style={globalStyles.title}>Absensi Berhasil!</Text>
        <Text style={globalStyles.subtitle}>Anda telah absen pada acara berikut:</Text>

        <Text style={styles.eventName}>{data || 'Data QR tidak ditemukan'}</Text>

        {/* Tombol balik ke halaman sebelumnya */}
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

const styles = StyleSheet.create({
  icon: {
    marginBottom: 15,
  },
  eventName: {
    color: '#38BDF8',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
  },
})
