import React, { useEffect, useState, useCallback } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  ActivityIndicator,
  RefreshControl
} from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import { supabase } from '../../lib/supabase'
import QRCode from 'react-native-qrcode-svg'
import { Ionicons } from '@expo/vector-icons'

export default function QrGenerator({ route, navigation }) {
  const event = route.params?.event
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [selectedQr, setSelectedQr] = useState(null) // For Modal

  useEffect(() => {
    if (!event) {
      Alert.alert('Error', 'Event tidak ditemukan')
      navigation.goBack()
      return
    }
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    try {
      const { data, error } = await supabase
        .from('qr_sessions')
        .select('*')
        .eq('event_id', event.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setSessions(data || [])
    } catch (e) {
      console.log('FETCH QR ERROR:', e)
      Alert.alert('Gagal', 'Gagal memuat daftar QR.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const onRefresh = useCallback(() => {
    setRefreshing(true)
    fetchSessions()
  }, [])

  const generateQr = async () => {
    try {
      const qrToken = `${event.id}-${Date.now()}`
      // Default expired 24 jam dari sekarang (opsional, sesuaikan logic backend)
      const expiredAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()

      const { data, error } = await supabase
        .from('qr_sessions')
        .insert({
          event_id: event.id,
          token: qrToken,
          expired_at: expiredAt
        })
        .select()
        .single()

      if (error) throw error

      Alert.alert('Sukses', 'QR Code berhasil dibuat!')
      fetchSessions() // Refresh list
    } catch (e) {
      Alert.alert('Gagal', e.message)
    }
  }

  const handleDelete = (id) => {
    Alert.alert(
      'Hapus QR?',
      'QR Code ini tidak akan bisa digunakan lagi.',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('qr_sessions')
                .delete()
                .eq('qr_id', id)

              if (error) throw error
              fetchSessions()
            } catch (e) {
              Alert.alert('Gagal', 'Gagal menghapus QR.')
            }
          }
        }
      ]
    )
  }

  const renderItem = ({ item }) => (
    <View style={localStyles.card}>
      <TouchableOpacity
        style={localStyles.cardContent}
        onPress={() => setSelectedQr(item)}
      >
        <QRCode value={item.token} size={50} />
        <View style={{ marginLeft: 15, flex: 1 }}>
          <Text style={localStyles.tokenText} numberOfLines={1}>
            Token: {item.token}
          </Text>
          <Text style={localStyles.dateText}>
            Dibuat: {new Date(item.created_at.includes('Z') || item.created_at.includes('+') ? item.created_at : item.created_at + 'Z').toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', hour12: false })}
          </Text>
          <Text style={[localStyles.dateText, { color: '#F87171' }]}>
            Exp: {new Date(item.expired_at.includes('Z') || item.expired_at.includes('+') ? item.expired_at : item.expired_at + 'Z').toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', hour12: false })}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={localStyles.deleteBtn}
        onPress={() => handleDelete(item.qr_id)}
      >
        <Ionicons name="trash-outline" size={20} color="white" />
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={globalStyles.container}>
      {/* HEADER */}
      <View style={globalStyles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={globalStyles.headerTitle}>Kelola QR Code</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={{ padding: 20 }}>
        <Text style={globalStyles.title}>{event?.title}</Text>
        <Text style={globalStyles.subtitle}>Daftar Sesi Absensi</Text>

        <TouchableOpacity style={globalStyles.button} onPress={generateQr}>
          <Text style={globalStyles.buttonText}>+ Buat QR Baru</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={sessions}
          keyExtractor={(item) => item.qr_id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
          }
          ListEmptyComponent={
            <Text style={[globalStyles.subtitle, { marginTop: 50 }]}>
              Belum ada QR Code. Silakan buat baru.
            </Text>
          }
        />
      )}

      {/* MODAL VIEW QR */}
      <Modal
        visible={!!selectedQr}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedQr(null)}
      >
        <View style={localStyles.modalOverlay}>
          <View style={localStyles.modalContent}>
            <Text style={localStyles.modalTitle}>Scan QR Ini</Text>
            {selectedQr && (
              <View style={{ alignItems: 'center', marginVertical: 20 }}>
                <QRCode value={selectedQr.token} size={200} />
              </View>
            )}
            <Text style={localStyles.tokenText}>{selectedQr?.token}</Text>

            <TouchableOpacity
              style={[globalStyles.button, { marginTop: 20 }]}
              onPress={() => setSelectedQr(null)}
            >
              <Text style={globalStyles.buttonText}>Tutup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const localStyles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tokenText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  dateText: {
    color: '#A9B3C1',
    fontSize: 12,
  },
  deleteBtn: {
    backgroundColor: '#EF4444',
    padding: 10,
    borderRadius: 8,
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  modalTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  }
})
