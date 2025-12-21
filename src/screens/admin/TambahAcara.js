import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
  ScrollView,
} from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import Header from '../../components/molecules/Header'
import { supabase } from '../../lib/supabase'
import * as ImagePicker from 'expo-image-picker'
import * as FileSystem from 'expo-file-system/legacy'
import BottomNav from '../../components/molecules/BottomNav'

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
    const dateStr = iso.includes('Z') || iso.includes('+') ? iso : iso + 'Z'
    const d = new Date(dateStr)
    const pad = (n) => String(n).padStart(2, '0')

    // Use Intl.DateTimeFormat to get parts in Asia/Jakarta
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    })

    const parts = formatter.formatToParts(d)
    const getPart = (type) => parts.find(p => p.type === type).value

    return `${getPart('year')}-${getPart('month')}-${getPart('day')} ${getPart('hour')}:${getPart('minute')}`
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

  const uploadToStorage = async (uri, eventId) => {
    const fileName = `events/${eventId}-${Date.now()}.jpg`
    const { data, error } = await supabase.storage
      .from('event-images')
      .createSignedUploadUrl(fileName)

    if (error) throw error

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

    const { data: publicData } = supabase.storage
      .from('event-images')
      .getPublicUrl(fileName)

    return publicData.publicUrl
  }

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
    <View style={globalStyles.container}>
      <Header
        title={editData ? 'Edit Acara' : 'Tambah Acara'}
        onLogout={() => navigation.replace('Login')}
      />
      <ScrollView
        contentContainerStyle={[
          globalStyles.scrollArea,
          globalStyles.scrollPadBottom100,
          { padding: 20 }
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[globalStyles.glassBox, { padding: 24 }]}>
          <Text style={[globalStyles.title, { fontSize: 22, marginBottom: 20 }]}>
            Informasi Acara
          </Text>

          {[
            ['Judul Acara', title, setTitle],
            ['Deskripsi Singkat', deskripsi, setDeskripsi],
            ['Nama Penyelenggara', penyelenggara, setPenyelenggara],
            ['Waktu (YYYY-MM-DD HH:mm)', startTime, setStartTime],
            ['Lokasi / Ruangan', location, setLocation],
          ].map(([ph, val, fn], i) => (
            <TextInput
              key={i}
              style={globalStyles.input}
              placeholder={ph}
              placeholderTextColor="#64748B"
              value={val}
              onChangeText={fn}
            />
          ))}

          <TouchableOpacity
            style={[globalStyles.button, globalStyles.buttonSecondary, { flexDirection: 'row', justifyContent: 'center' }]}
            onPress={pickImage}
          >
            <Text style={globalStyles.buttonText}>
              {localImage || imageUrl ? 'Ganti Foto Banner' : 'Pilih Foto Banner'}
            </Text>
          </TouchableOpacity>

          {(localImage || imageUrl) && (
            <Image
              source={{ uri: localImage || imageUrl }}
              style={[globalStyles.eventImagePreview, { height: 160, marginTop: 15 }]}
            />
          )}

          <TouchableOpacity
            style={[globalStyles.button, loading && { opacity: 0.7 }, { marginTop: 30 }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={globalStyles.buttonText}>
              {loading ? 'Menyimpan...' : 'Simpan Acara'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[globalStyles.button, globalStyles.buttonSecondary, { backgroundColor: 'transparent', borderWidth: 0 }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={[globalStyles.buttonText, { color: '#94A3B8', fontSize: 14 }]}>Batalkan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <BottomNav navigation={navigation} />
    </View>
  )
}
