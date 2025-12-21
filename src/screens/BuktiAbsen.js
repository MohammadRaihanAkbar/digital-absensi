import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  TextInput,
  Platform,
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import * as FileSystem from 'expo-file-system/legacy'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'
import { supabase } from '../lib/supabase'

export default function BuktiAbsen({ route, navigation }) {
  const token = (route.params?.token || '').trim()

  const [nim, setNim] = useState('')
  const [nama, setNama] = useState('')
  const [fotoUri, setFotoUri] = useState(null)
  const [loading, setLoading] = useState(false)

  // ===== AMBIL FOTO DARI KAMERA =====
  const ambilFoto = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Info', 'Kamera hanya di Android / iOS')
      return
    }

    const { status } = await ImagePicker.requestCameraPermissionsAsync()
    if (status !== 'granted') {
      Alert.alert('Izin ditolak', 'Kamera wajib diizinkan')
      return
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    })

    if (!result.canceled) {
      setFotoUri(result.assets[0].uri)
    }
  }

  // ===== UPLOAD BUKTI FOTO  =====
  const uploadBukti = async (uri) => {
    const fileName = `${nim}-${Date.now()}.jpg`

    // 1) minta signed upload URL (BUCKET SESUAI: bukti-absen)
    const { data, error } = await supabase.storage
      .from('bukti-absen')
      .createSignedUploadUrl(fileName)

    if (error) {
      console.log('SIGNED URL ERROR:', error)
      throw new Error('Bucket tidak ditemukan')
    }

    // 2) upload native via PUT
    const uploadResult = await FileSystem.uploadAsync(
      data.signedUrl,
      uri,
      {
        httpMethod: 'PUT',
        headers: { 'Content-Type': 'image/jpeg' },
      }
    )

    if (uploadResult.status !== 200) {
      throw new Error('Upload foto gagal')
    }

    // 3) ambil public URL
    const { data: publicData } = supabase.storage
      .from('bukti-absen')
      .getPublicUrl(fileName)

    return publicData.publicUrl
  }

  // ===== KIRIM ABSENSI =====
  const kirimAbsensi = async () => {
    if (!nim || !nama || !fotoUri) {
      Alert.alert('Error', 'NIM, Nama, dan Foto wajib diisi')
      return
    }

    setLoading(true)

    try {
      // 1) validasi QR
      const { data: qr, error: qrError } = await supabase
        .from('qr_sessions')
        .select('*')
        .eq('token', token)
        .single()

      if (qrError || !qr) throw new Error('QR tidak valid')

      // 2) upload foto
      const fotoUrl = await uploadBukti(fotoUri)

      // 3) insert ke database
      const { error: insertError } = await supabase
        .from('attendances')
        .insert({
          nim,
          nama,
          event_id: qr.event_id,
          token,
          waktu_absen: new Date().toISOString(),
          foto_bukti: fotoUrl,
        })

      if (insertError) throw insertError

      Alert.alert('Sukses', 'Absensi berhasil', [
        { text: 'OK', onPress: () => navigation.replace('DashboardUser') },
      ])
    } catch (e) {
      Alert.alert('Gagal', e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={[globalStyles.centerContainer, { paddingHorizontal: 20 }]}>
      <Header title="Bukti Absen" onLogout={() => navigation.replace('Login')} />

      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>Form Bukti Absensi</Text>

        <TextInput
          placeholder="Masukkan NIM"
          placeholderTextColor="#ccc"
          value={nim}
          onChangeText={setNim}
          keyboardType="number-pad"
          style={styles.input}
        />

        <TextInput
          placeholder="Masukkan Nama Lengkap"
          placeholderTextColor="#ccc"
          value={nama}
          onChangeText={setNama}
          style={styles.input}
        />

        {fotoUri && <Image source={{ uri: fotoUri }} style={styles.preview} />}

        <TouchableOpacity style={globalStyles.button} onPress={ambilFoto}>
          <Text style={globalStyles.buttonText}>
            {fotoUri ? 'Ambil Ulang Foto' : 'Ambil Foto Bukti'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { marginTop: 10 }]}
          onPress={kirimAbsensi}
          disabled={loading}
        >
          <Text style={globalStyles.buttonText}>
            {loading ? 'Mengirim...' : 'Kirim Absensi'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 14,
    color: '#fff',
    marginBottom: 12,
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginVertical: 12,
  },
})