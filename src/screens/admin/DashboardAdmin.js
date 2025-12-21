import React, { useCallback, useState } from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ActivityIndicator
} from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { globalStyles } from '../../styles/globalStyles'
import Header from '../../components/molecules/Header'
import BottomNav from '../../components/molecules/BottomNav'
import { supabase } from '../../lib/supabase'
import { Ionicons } from '@expo/vector-icons'


export default function DashboardAdmin({ navigation }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  const formatDate = (iso) => {
    if (!iso) return '-'
    try {
      const dateStr = iso.includes('Z') || iso.includes('+') ? iso : iso + 'Z'
      return new Date(dateStr).toLocaleDateString('id-ID', {
        timeZone: 'Asia/Jakarta',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    } catch {
      return iso
    }
  }

  const fetchEvents = async () => {
    setLoading(true)

    const { data, error } = await supabase
      .from('events')
      .select(`
        event_id,
        nama_event,
        tanggal_mulai,
        lokasi,
        image_url:gambar_event,
        deskripsi,
        penyelenggara
      `)
      .order('tanggal_mulai', { ascending: true })

    if (error) {
      console.log('FETCH EVENT ERROR:', error)
      setEvents([])
    } else {
      const mapped = (data || []).map(e => ({
        id: e.event_id,
        title: e.nama_event,
        start_time: e.tanggal_mulai,
        location: e.lokasi,
        image_url: e.image_url,
        deskripsi: e.deskripsi,
        penyelenggara: e.penyelenggara,
      }))
      setEvents(mapped)
    }

    setLoading(false)
  }

  useFocusEffect(useCallback(() => { fetchEvents() }, []))

  return (
    <SafeAreaView style={globalStyles.container}>
      <Header
        title="Dashboard Admin"
        onLogout={() => navigation.navigate('Login')}
      />

      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={globalStyles.card}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('DetailAcara', { acara: item })}
          >
            <Image
              source={item.image_url ? { uri: item.image_url } : require('../../../assets/seminar.jpg')}
              style={globalStyles.eventImage}
            />
            <View style={globalStyles.cardContent}>
              <Text style={globalStyles.cardTitle} numberOfLines={1}>{item.title}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                <Ionicons name="calendar-outline" size={14} color="#60A5FA" />
                <Text style={[globalStyles.cardSubtitle, { marginLeft: 6 }]}>{formatDate(item.start_time)}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="location-outline" size={14} color="#94A3B8" />
                <Text style={[globalStyles.cardSubtitle, { marginLeft: 6 }]} numberOfLines={1}>{item.location || '-'}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListHeaderComponent={() => (
          <View style={{ marginBottom: 10 }}>
            <View style={globalStyles.sectionHeader}>
              <View style={globalStyles.accentBar} />
              <Text style={globalStyles.sectionTitle}>Daftar Acara Kampus</Text>
            </View>

            {loading && (
              <View style={[globalStyles.glassBox, globalStyles.mt20]}>
                <ActivityIndicator color="#3B82F6" />
                <Text style={[globalStyles.subtitle, globalStyles.centerText, globalStyles.mt10]}>
                  Memuat acara...
                </Text>
              </View>
            )}
            {!loading && events.length === 0 && (
              <View style={[globalStyles.glassBox, globalStyles.mt20]}>
                <Text style={[globalStyles.subtitle, globalStyles.centerText]}>
                  Belum ada acara.
                </Text>
              </View>
            )}
          </View>
        )}
        contentContainerStyle={[
          globalStyles.scrollArea,
          globalStyles.scrollPadBottom100
        ]}
        showsVerticalScrollIndicator={false}
      />

      <BottomNav navigation={navigation} />
    </SafeAreaView>
  )
}
