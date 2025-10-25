import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'
import BottomNav from '../components/molecules/BottomNav'

export default function DashboardAdmin({ navigation }) {
  const acaraList = [
    {
      id: 1,
      title: 'Kajian Akbar Mahasiswa',
      date: '20 Okt 2025',
      lokasi: 'Aula Utama Kampus',
      pemateri: 'Ust. Ahmad Fauzi',
      image: require('../../assets/Puncak_acara.jpg'),
    },
    {
      id: 2,
      title: 'Seminar Kewirausahaan Kampus',
      date: '25 Okt 2025',
      lokasi: 'Gedung Rektorat Lt. 3',
      pemateri: 'Budi Santoso, S.E., M.M.',
      image: require('../../assets/seminar.jpg'),
    },
    {
      id: 3,
      title: 'Rapat Program Kerja Himpunan',
      date: '28 Okt 2025',
      lokasi: 'Ruang BEM Kampus',
      pemateri: 'Ketua Himpunan',
      image: require('../../assets/rapat.jpg'),
    },
  ]

  return (
    <SafeAreaView style={globalStyles.container}>
      {/* Header tetap di atas */}
      <Header title="Dashboard Admin" onLogout={() => navigation.replace('Login')} />

      {/* Konten scrollable */}
      <View style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[globalStyles.scrollArea, { paddingBottom: 100 }]}
          showsVerticalScrollIndicator={false}
        >

          <View style={globalStyles.glassBox}>
            <Text style={globalStyles.title}>Daftar Acara Kampus</Text>

            {acaraList.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[globalStyles.card, { padding: 0, overflow: 'hidden' }]}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('DetailAcara', { acara: item })}
              >
                <Image source={item.image} style={globalStyles.eventImage} />
                <View style={globalStyles.eventContent}>
                  <Text style={globalStyles.cardTitle}>{item.title}</Text>
                  <Text style={globalStyles.cardSubtitle}>
                    {item.date} • {item.lokasi}
                  </Text>
                  <Text style={globalStyles.cardCount}>{item.pemateri}</Text>
                </View>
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
      </View>

      {/* Bottom Nav dipisah agar tidak ikut scroll */}
      <BottomNav />
    </SafeAreaView>
  )
}
