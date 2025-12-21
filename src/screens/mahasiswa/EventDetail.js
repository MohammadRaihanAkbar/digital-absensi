import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator, StyleSheet } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import Header from '../../components/molecules/Header'
import BottomNav from '../../components/molecules/BottomNav'
import { supabase } from '../../lib/supabase'
import { Ionicons } from '@expo/vector-icons'

export default function EventDetail({ route, navigation }) {
  const event = route.params?.event
  const [attendances, setAttendances] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (event) {
      fetchAttendances()
    }
  }, [event])

  const fetchAttendances = async () => {
    try {
      const { data, error } = await supabase
        .from('attendances')
        .select('*')
        .eq('event_id', event.id)
        .order('waktu_absen', { ascending: false })

      if (error) throw error
      setAttendances(data || [])
    } catch (e) {
      console.error('Fetch Attendance Error:', e.message)
    } finally {
      setLoading(false)
    }
  }

  if (!event) {
    return (
      <View style={globalStyles.centerContainer}>
        <Text style={globalStyles.subtitle}>Event tidak ditemukan</Text>
      </View>
    )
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

  return (
    <View style={globalStyles.container}>
      <Header title="Detail Acara" onLogout={() => navigation.replace('Login')} />
      <ScrollView
        contentContainerStyle={[globalStyles.scrollArea, globalStyles.scrollPadBottom100]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[globalStyles.glassBox, { margin: 20 }]}>
          {/* IMAGE */}
          <Image
            source={
              event.image_url
                ? { uri: event.image_url }
                : require('../../../assets/seminar.jpg')
            }
            style={globalStyles.eventDetailImage}
            resizeMode="cover"
          />

          {/* TITLE */}
          <Text style={globalStyles.title}>{event.title}</Text>

          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={16} color="#94A3B8" />
            <Text style={styles.infoText}>{formatDateTime(event.start_time)}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={16} color="#94A3B8" />
            <Text style={styles.infoText}>{event.location || '-'}</Text>
          </View>

          {/* DESKRIPSI */}
          {event.deskripsi ? (
            <>
              <Text style={globalStyles.detailLabel}>Deskripsi</Text>
              <Text style={globalStyles.detailValue}>{event.deskripsi}</Text>
            </>
          ) : null}

          {/* PENYELENGGARA */}
          {event.penyelenggara ? (
            <>
              <Text style={globalStyles.detailLabel}>Penyelenggara</Text>
              <Text style={globalStyles.detailValue}>{event.penyelenggara}</Text>
            </>
          ) : null}

          {/* BUTTON */}
          <TouchableOpacity
            style={[globalStyles.button, globalStyles.mt25]}
            onPress={() => navigation.goBack()}
          >
            <Text style={globalStyles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        </View>

        {/* ATTENDANCE LIST (READ-ONLY) */}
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
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#1E293B',
  },
  attendanceInfo: {
    flex: 1,
    marginLeft: 12,
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  studentNim: {
    color: '#94A3B8',
    fontSize: 12,
  },
  attendanceTime: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 2,
  }
})
