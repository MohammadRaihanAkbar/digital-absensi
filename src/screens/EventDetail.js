import React from 'react'
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native'
import { globalStyles } from '../styles/globalStyles'

export default function EventDetail({ route, navigation }) {
  const event = route.params?.event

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
      return new Date(iso).toLocaleString()
    } catch {
      return iso
    }
  }

  return (
    <View style={globalStyles.centerContainer}>
      <ScrollView
        contentContainerStyle={globalStyles.scrollArea}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.glassBox}>
          {/* IMAGE */}
          <Image
            source={
              event.image_url
                ? { uri: event.image_url }
                : require('../../assets/seminar.jpg')
            }
            style={globalStyles.eventDetailImage}
            resizeMode="cover"
          />

          {/* TITLE */}
          <Text style={globalStyles.title}>{event.title}</Text>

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

          {/* WAKTU */}
          <Text style={globalStyles.detailLabel}>Waktu Mulai</Text>
          <Text style={globalStyles.detailValue}>
            {formatDateTime(event.start_time)}
          </Text>

          {event.end_time ? (
            <>
              <Text style={globalStyles.detailLabel}>Waktu Selesai</Text>
              <Text style={globalStyles.detailValue}>
                {formatDateTime(event.end_time)}
              </Text>
            </>
          ) : null}

          {/* LOKASI */}
          <Text style={globalStyles.detailLabel}>Lokasi</Text>
          <Text style={globalStyles.detailValue}>
            {event.location || '-'}
          </Text>

          {/* KEHADIRAN (PLACEHOLDER) */}
          <Text style={globalStyles.detailLabel}>Peserta Hadir</Text>
          <Text style={globalStyles.detailValue}>
            Belum ada data kehadiran
          </Text>

          {/* BUTTON */}
          <TouchableOpacity
            style={[globalStyles.button, globalStyles.mt25]}
            onPress={() => navigation.goBack()}
          >
            <Text style={globalStyles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}
