import React, { useCallback, useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ActivityIndicator
} from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'
import BottomNav from '../components/molecules/BottomNav'
import { supabase } from '../lib/supabase'

export default function DashboardAdmin({ navigation }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  const formatDate = (iso) => {
    if (!iso) return '-'
    try { return new Date(iso).toLocaleDateString() } catch { return iso }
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
      <Header title="Dashboard Admin" />

      <View style={globalStyles.flex1}>
        <ScrollView
          contentContainerStyle={[
            globalStyles.scrollArea,
            globalStyles.scrollPadBottom100
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={globalStyles.glassBox}>
            <Text style={globalStyles.title}>Daftar Acara Kampus</Text>

            {loading ? (
              <View style={globalStyles.mt20}>
                <ActivityIndicator />
                <Text style={[globalStyles.subtitle, globalStyles.centerText, globalStyles.mt10]}>
                  Memuat acara...
                </Text>
              </View>
            ) : events.length === 0 ? (
              <View style={globalStyles.mt20}>
                <Text style={[globalStyles.subtitle, globalStyles.centerText]}>
                  Belum ada acara.
                </Text>
              </View>
            ) : (
              events.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[globalStyles.card, globalStyles.cardNoPadding]}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate('DetailAcara', { acara: item })}
                >
                  {/* ===== BANNER FINAL ===== */}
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
                    <Text style={globalStyles.cardTitle}>{item.title}</Text>
                    <Text style={globalStyles.cardSubtitle}>
                      {formatDate(item.start_time)} • {item.location || '-'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            )}

            <TouchableOpacity
              style={[globalStyles.button, globalStyles.mt20]}
              onPress={() => navigation.navigate('TambahAcara')}
            >
              <Text style={globalStyles.buttonText}>+ Tambah Acara</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      <BottomNav navigation={navigation} />
    </SafeAreaView>
  )
}
