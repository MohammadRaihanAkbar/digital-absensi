import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import { supabase } from '../lib/supabase'
import * as ImagePicker from 'expo-image-picker'
import * as FileSystem from 'expo-file-system/legacy'

export default function TambahAcara({ route, navigation }) {
  const editData = route.params?.editData || null

  const [title, setTitle] = useState(editData?.title || '')
  const [deskripsi, setDeskripsi] = useState(editData?.deskripsi || '')
  const [penyelenggara, setPenyelenggara] = useState(editData?.penyelenggara || '')
  const [startTime, setStartTime] = useState('')
  const [location, setLocation] = useState(editData?.location || '')
  const [imageUrl, setImageUrl] = useState(editData?.image_url || '')
  const [localImage, setLocalImage] = useState(null)
  const [loading, setLoading] = useState(false)

  const formatForInput = (iso) => {
    if (!iso) return ''
    const d = new Date(iso)
    const pad = (n) => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
  }

  const toIso = (str) => {
    if (!str) return null
    return str.trim().replace(' ', 'T') + ':00'
  }

  useEffect(() => {
    if (editData) {
      setStartTime(formatForInput(editData.start_time))
    }
  }, [editData])

  // ===== PICK IMAGE =====
  const pickImage = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Info', 'Upload foto hanya di Android / iOS')
      return
    }

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (status !== 'granted') {
      Alert.alert('Izin ditolak', 'Akses galeri dibutuhkan')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
    })

    if (!result.canceled) {
      setLocalImage(result.assets[0].uri)
    }
  }

  // ===== UPLOAD IMAGE (FINAL & BENAR) =====
 const uploadToStorage = async (uri, eventId) => {
  const fileName = `events/${eventId}-${Date.now()}.jpg`

  // 1. Minta signed upload URL dari Supabase
  const { data, error } = await supabase.storage
    .from('event-images')
    .createSignedUploadUrl(fileName)

  if (error) throw error

  // 2. Upload file langsung (native, TANPA BLOB)
  const uploadResult = await FileSystem.uploadAsync(
    data.signedUrl,
    uri,
    {
      httpMethod: 'PUT',
      headers: {
        'Content-Type': 'image/jpeg',
      },
    }
  )

  if (uploadResult.status !== 200) {
    throw new Error('Upload gagal')
  }

  // 3. Ambil public URL
  const { data: publicData } = supabase.storage
    .from('event-images')
    .getPublicUrl(fileName)

  return publicData.publicUrl
}



  // ===== SUBMIT =====
  const handleSubmit = async () => {
    if (!title || !deskripsi || !penyelenggara || !startTime || !location) {
      Alert.alert('Lengkapi data', 'Semua field wajib diisi')
      return
    }

    if (!editData && !localImage) {
      Alert.alert('Foto wajib', 'Pilih foto acara')
      return
    }

    setLoading(true)

    try {
      let eventId = editData?.id

      if (!editData) {
        const { data, error } = await supabase
          .from('events')
          .insert({
            nama_event: title,
            deskripsi,
            tanggal_mulai: toIso(startTime),
            lokasi: location,
            penyelenggara,
          })
          .select('event_id')
          .single()

        if (error) throw error
        eventId = data.event_id
      }

      if (editData) {
        const { error } = await supabase
          .from('events')
          .update({
            nama_event: title,
            deskripsi,
            tanggal_mulai: toIso(startTime),
            lokasi: location,
            penyelenggara,
          })
          .eq('event_id', editData.id)

        if (error) throw error
      }

      if (localImage) {
        const publicUrl = await uploadToStorage(localImage, eventId)
        await supabase
          .from('events')
          .update({ gambar_event: publicUrl })
          .eq('event_id', eventId)
      }

      Alert.alert('Berhasil', editData ? 'Acara diperbarui' : 'Acara ditambahkan')
      navigation.replace('DashboardAdmin')
    } catch (e) {
      Alert.alert('Gagal', e.message)
    }

    setLoading(false)
  }

  return (
    <View style={globalStyles.centerContainer}>
      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>
          {editData ? 'Edit Acara' : 'Tambah Acara Baru'}
        </Text>

        {[
          ['Judul', title, setTitle],
          ['Deskripsi Acara', deskripsi, setDeskripsi],
          ['Penyelenggara', penyelenggara, setPenyelenggara],
          ['Mulai (YYYY-MM-DD HH:mm)', startTime, setStartTime],
          ['Lokasi', location, setLocation],
        ].map(([ph, val, fn], i) => (
          <TextInput
            key={i}
            style={[globalStyles.input, { color: '#fff' }]}
            placeholder={ph}
            placeholderTextColor="#ccc"
            value={val}
            onChangeText={fn}
          />
        ))}

        <TouchableOpacity style={globalStyles.button} onPress={pickImage}>
          <Text style={globalStyles.buttonText}>
            {localImage || imageUrl ? 'Ganti Foto' : 'Pilih Foto'}
          </Text>
        </TouchableOpacity>

        {(localImage || imageUrl) && (
          <Image
            source={{ uri: localImage || imageUrl }}
            style={globalStyles.eventImagePreview}
          />
        )}

        <TouchableOpacity
          style={[globalStyles.button, loading && { opacity: 0.7 }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={globalStyles.buttonText}>
            {loading ? 'Menyimpan...' : 'Simpan'}
          </Text>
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
