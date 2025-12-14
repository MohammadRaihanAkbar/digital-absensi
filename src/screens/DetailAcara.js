import React from 'react'
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import { supabase } from '../lib/supabase'

export default function DetailAcara({ route, navigation }) {
  const { acara } = route.params

  const formatDateTime = (iso) => {
    if (!iso) return '-'
    try { return new Date(iso).toLocaleString() } catch { return iso }
  }

  const handleDelete = async () => {
    Alert.alert(
      'Hapus Acara?',
      'Acara ini akan dihapus permanen.',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('events')
                .delete()
                .eq('event_id', acara.id)

              if (error) throw error
              Alert.alert('Berhasil', 'Acara berhasil dihapus.')
              navigation.replace('DashboardAdmin')
            } catch (e) {
              Alert.alert('Gagal', e?.message || 'Tidak bisa menghapus acara.')
            }
          },
        },
      ]
    )
  }

  return (
    <View style={globalStyles.centerContainer}>
      <View style={globalStyles.glassBox}>
        {/* ===== IMAGE ===== */}
        <Image
          source={
            acara.image_url
              ? { uri: acara.image_url }
              : require('../../assets/seminar.jpg')
          }
          style={globalStyles.eventDetailImage}
          resizeMode="cover"
        />

        {/* ===== INFO ACARA ===== */}
        <Text style={globalStyles.title}>{acara.title}</Text>

        <Text style={globalStyles.detailLabel}>Waktu Mulai</Text>
        <Text style={globalStyles.detailValue}>
          {formatDateTime(acara.start_time)}
        </Text>

        <Text style={globalStyles.detailLabel}>Lokasi</Text>
        <Text style={globalStyles.detailValue}>
          {acara.location || '-'}
        </Text>

        <Text style={globalStyles.detailLabel}>Penyelenggara</Text>
        <Text style={globalStyles.detailValue}>
          {acara.penyelenggara || '-'}
        </Text>

        <Text style={globalStyles.detailLabel}>Deskripsi</Text>
        <Text style={globalStyles.detailValue}>
          {acara.deskripsi || '-'}
        </Text>

        {/* ===== SECTION DAFTAR HADIR ===== */}
        <View style={{ marginTop: 24 }}>
          <Text style={globalStyles.detailLabel}>
            Peserta Hadir
          </Text>

          <View
            style={{
              marginTop: 8,
              padding: 12,
              borderRadius: 12,
              backgroundColor: 'rgba(255,255,255,0.08)',
            }}
          >
            <Text style={globalStyles.detailValue}>
              Belum ada peserta yang melakukan absensi.
            </Text>
          </View>
        </View>

        {/* ===== ACTION ===== */}
        <TouchableOpacity
          style={[globalStyles.button, globalStyles.mt20]}
          onPress={() => navigation.navigate('TambahAcara', { editData: acara })}
        >
          <Text style={globalStyles.buttonText}>Edit Acara</Text>
        </TouchableOpacity>

        <TouchableOpacity
  onPress={() =>
  navigation.navigate('QrGenerator', { event: acara })
}

>
  <Text style={globalStyles.buttonText}>Generate QR</Text>
</TouchableOpacity>


        <TouchableOpacity
          style={[globalStyles.button, globalStyles.buttonDanger]}
          onPress={handleDelete}
        >
          <Text style={globalStyles.buttonText}>Hapus Acara</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, globalStyles.buttonSecondary]}
          onPress={() => navigation.replace('DashboardAdmin')}
        >
          <Text style={globalStyles.buttonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
