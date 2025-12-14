import React, { useEffect, useRef, useState } from 'react'
import {
  View,
  Animated,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'
import BottomNav from '../components/molecules/BottomNav'
import { supabase } from '../lib/supabase'

export default function DashboardUser({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  const formatDate = (iso) => {
    if (!iso) return '-'
    try {
      return new Date(iso).toLocaleDateString()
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
        image_url:gambar_event
      `)
      .order('tanggal_mulai', { ascending: true })

    if (error) {
      console.log('FETCH EVENT USER ERROR:', error)
      setEvents([])
    } else {
      // 🔥 MAPPING BIAR UI SAMA DENGAN ADMIN
      const mapped = (data || []).map((e) => ({
        id: e.event_id,
        title: e.nama_event,
        start_time: e.tanggal_mulai,
        location: e.lokasi,
        image_url: e.image_url,
      }))
      setEvents(mapped)
    }

    setLoading(false)
  }

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()

    fetchEvents()
  }, [])

  return (
    <View style={globalStyles.container}>
      <Header
        title="Dashboard Pengguna"
        onLogout={() => navigation.replace('Login')}
      />

      <Animated.View style={[globalStyles.flex1, { opacity: fadeAnim }]}>
        <ScrollView
          contentContainerStyle={[
            globalStyles.scrollArea,
            globalStyles.scrollPadBottom120,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={globalStyles.glassBox}>
            <Text style={globalStyles.title}>Daftar Acara Kampus</Text>

            {loading ? (
              <View style={globalStyles.mt20}>
                <ActivityIndicator />
                <Text
                  style={[
                    globalStyles.subtitle,
                    globalStyles.centerText,
                    globalStyles.mt10,
                  ]}
                >
                  Memuat acara...
                </Text>
              </View>
            ) : events.length === 0 ? (
              <View style={globalStyles.mt20}>
                <Text
                  style={[
                    globalStyles.subtitle,
                    globalStyles.centerText,
                  ]}
                >
                  Belum ada acara.
                </Text>
              </View>
            ) : (
              events.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[globalStyles.card, globalStyles.cardNoPadding]}
                  activeOpacity={0.9}
                  onPress={() =>
                    navigation.navigate('EventDetail', { event: item })
                  }
                >
                  <Image
                    source={
                      item.image_url
                        ? { uri: item.image_url }
                        : require('../../assets/seminar.jpg')
                    }
                    style={globalStyles.eventImage}
                    resizeMode="cover"
                  />

                  <View style={globalStyles.eventContent}>
                    <Text style={globalStyles.cardTitle}>
                      {item.title}
                    </Text>
                    <Text style={globalStyles.cardSubtitle}>
                      {formatDate(item.start_time)} •{' '}
                      {item.location || '-'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        </ScrollView>
      </Animated.View>

      <BottomNav route={{ name: 'DashboardUser' }} navigation={navigation} />
    </View>
  )
}
