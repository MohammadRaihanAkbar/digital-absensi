import React, { useEffect } from 'react'
import { View, Animated, Text, ScrollView, TouchableOpacity } from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'
import QrSection from '../components/molecules/QrSection'

export default function DashboardAdmin({ navigation }) {
  const fadeAnim = new Animated.Value(0)

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }, [])

  const acaraList = [
    {
      id: 1,
      title: 'Kajian Akbar Mahasiswa',
      date: '20 Okt 2025',
      lokasi: 'Aula Utama Kampus',
      pemateri: 'Ust. Ahmad Fauzi',
    },
    {
      id: 2,
      title: 'Seminar Kewirausahaan Kampus',
      date: '25 Okt 2025',
      lokasi: 'Gedung Rektorat Lt. 3',
      pemateri: 'Budi Santoso, S.E., M.M.',
    },
    {
      id: 3,
      title: 'Rapat Program Kerja Himpunan',
      date: '28 Okt 2025',
      lokasi: 'Ruang BEM Kampus',
      pemateri: 'Ketua Himpunan',
    },
  ]

  return (
    <Animated.View style={[globalStyles.container, { opacity: fadeAnim }]}>
      <Header title="Dashboard Admin" onLogout={() => navigation.replace('Login')} />
      <ScrollView contentContainerStyle={globalStyles.scrollArea}>
        <QrSection
          onScan={() => navigation.navigate('QrScanner')}
        />

        <View style={globalStyles.glassBox}>
          <Text style={globalStyles.title}>Daftar Acara Kampus</Text>

          {acaraList.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={globalStyles.card}
              onPress={() => navigation.navigate('DetailAcara', { acara: item })}
            >
              <Text style={globalStyles.cardTitle}>{item.title}</Text>
              <Text style={globalStyles.cardSubtitle}>
                {item.date} • {item.lokasi}
              </Text>
              <Text style={globalStyles.cardCount}>{item.pemateri}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[globalStyles.button, { marginTop: 20 }]}
            onPress={() => navigation.navigate('TambahAcara')}
          >
            <Text style={globalStyles.buttonText}>+ Tambah Acara</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Animated.View>
  )
}
