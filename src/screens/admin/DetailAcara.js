import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, Image, Alert, ScrollView, ActivityIndicator, StyleSheet, Dimensions } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import { supabase } from '../../lib/supabase'
import Header from '../../components/molecules/Header'
import BottomNav from '../../components/molecules/BottomNav'
import { Ionicons } from '@expo/vector-icons'

const { width } = Dimensions.get('window')

export default function DetailAcara({ route, navigation }) {
  const { acara } = route.params
  const [attendances, setAttendances] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAttendances()
  }, [])

  const fetchAttendances = async () => {
    try {
      const { data, error } = await supabase
        .from('attendances')
        .select('*')
        .eq('event_id', acara.id)
        .order('waktu_absen', { ascending: false })

      if (error) throw error
      setAttendances(data || [])
    } catch (e) {
      console.error('Fetch Attendance Error:', e.message)
    } finally {
      setLoading(false)
    }
  }

  const formatDateTime = (iso) => {
    if (!iso) return '-'
    try {
      // Pastikan string ISO dianggap sebagai UTC dengan menambahkan 'Z' jika tidak ada
      const dateStr = iso.includes('Z') || iso.includes('+') ? iso : iso + 'Z'
      return new Date(dateStr).toLocaleString('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour12: false,
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return iso
    }
  }

  const handleDeleteAttendance = (id, name) => {
    Alert.alert(
      'Hapus Absensi',
      `Yakin ingin menghapus absensi ${name}?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('attendances')
                .delete()
                .eq('attendance_id', id)

              if (error) throw error
              Alert.alert('Sukses', 'Data absensi berhasil dihapus')
              fetchAttendances()
            } catch (e) {
              Alert.alert('Gagal', e.message)
            }
          }
        }
      ]
    )
  }

  const handleDeleteEvent = async () => {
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
    <View style={globalStyles.container}>
      <Header title="Detail Acara" onLogout={() => navigation.replace('Login')} />
      <ScrollView contentContainerStyle={globalStyles.scrollPadBottom100}>
        <View style={[globalStyles.glassBox, { margin: 20 }]}>
          {/* ===== IMAGE ===== */}
          <Image
            source={
              acara.image_url
                ? { uri: acara.image_url }
                : require('../../../assets/seminar.jpg')
            }
            style={globalStyles.eventDetailImage}
            resizeMode="cover"
          />

          {/* ===== INFO ACARA ===== */}
          <Text style={globalStyles.title}>{acara.title}</Text>

          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={16} color="#94A3B8" />
            <Text style={styles.infoText}>{formatDateTime(acara.start_time)}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={16} color="#94A3B8" />
            <Text style={styles.infoText}>{acara.location || '-'}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="business-outline" size={16} color="#94A3B8" />
            <Text style={styles.infoText}>{acara.penyelenggara || '-'}</Text>
          </View>

          <Text style={globalStyles.detailLabel}>Deskripsi</Text>
          <Text style={globalStyles.detailValue}>{acara.deskripsi || '-'}</Text>

          {/* ===== ACTION BUTTONS ===== */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[globalStyles.button, { flex: 1, marginRight: 10 }]}
              onPress={() => navigation.navigate('TambahAcara', { editData: acara })}
            >
              <Text style={globalStyles.buttonText}>Edit Acara</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[globalStyles.button, { flex: 1, backgroundColor: '#8B5CF6' }]}
              onPress={() => navigation.navigate('QrGenerator', { event: acara })}
            >
              <Text style={globalStyles.buttonText}>Kelola QR</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[globalStyles.button, globalStyles.buttonDanger, { width: '100%' }]}
            onPress={handleDeleteEvent}
          >
            <Text style={globalStyles.buttonText}>Hapus Acara</Text>
          </TouchableOpacity>
        </View>

        {/* ===== ATTENDANCE LIST ===== */}
        <View style={[globalStyles.glassBox, { margin: 20, marginTop: 0, padding: 20 }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 15 }}>
            <Text style={[globalStyles.title, { fontSize: 18, marginBottom: 0 }]}>Daftar Kehadiran</Text>
            <View style={{ backgroundColor: 'rgba(59, 130, 246, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }}>
              <Text style={{ color: '#60A5FA', fontSize: 12, fontWeight: '700' }}>{attendances.length} Peserta</Text>
            </View>
          </View>

          {loading ? (
            <ActivityIndicator color="#3B82F6" style={{ marginVertical: 20 }} />
          ) : attendances.length === 0 ? (
            <Text style={[globalStyles.subtitle, { marginTop: 10 }]}>Belum ada mahasiswa yang absen.</Text>
          ) : (
            attendances.map((item) => (
              <View key={item.attendance_id} style={styles.attendanceCard}>
                <Image
                  source={item.foto_bukti ? { uri: item.foto_bukti } : require('../../../assets/profile_user.jpg')}
                  style={styles.attendancePhoto}
                />
                <View style={styles.attendanceInfo}>
                  <Text style={styles.studentName}>{item.nama}</Text>
                  <Text style={styles.studentNim}>{item.nim}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Ionicons name="time-outline" size={12} color="#64748B" />
                    <Text style={styles.attendanceTime}>{formatDateTime(item.waktu_absen)}</Text>
                  </View>
                </View>
                <View style={styles.attendanceActions}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('EditAttendance', { attendance: item, onUpdate: fetchAttendances })}
                    style={[styles.iconBtn, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}
                  >
                    <Ionicons name="create-outline" size={18} color="#3B82F6" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteAttendance(item.attendance_id, item.nama)}
                    style={[styles.iconBtn, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}
                  >
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
      <BottomNav />
    </View>
  )
}

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    width: '100%',
  },
  infoText: {
    color: '#E2E8F0',
    fontSize: 14,
    marginLeft: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    width: '100%',
  },
  attendanceCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  attendancePhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1E293B',
  },
  attendanceInfo: {
    flex: 1,
    marginLeft: 12,
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  studentNim: {
    color: '#94A3B8',
    fontSize: 13,
  },
  attendanceTime: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  attendanceActions: {
    flexDirection: 'row',
  },
  iconBtn: {
    padding: 8,
    marginLeft: 4,
  }
})
