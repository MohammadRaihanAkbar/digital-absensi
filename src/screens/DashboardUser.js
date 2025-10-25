import React, { useEffect } from 'react'
import { View, Animated, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'
import BottomNav from '../components/molecules/BottomNav'

export default function DashboardUser({ navigation }) {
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
    <View style={globalStyles.container}>
      <Header title="Dashboard Pengguna" onLogout={() => navigation.replace('Login')} />

      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        <ScrollView
          contentContainerStyle={[globalStyles.scrollArea, { paddingBottom: 120 }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Box Acara */}
          <View style={globalStyles.glassBox}>
            <Text style={globalStyles.title}>Daftar Acara Kampus</Text>

            {acaraList.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={globalStyles.card}
                onPress={() => navigation.navigate('EventDetail', { event: item })}
              >
                <Image
                  source={item.image}
                  style={{
                    width: '100%',
                    height: 160,
                    borderRadius: 12,
                    marginBottom: 10,
                  }}
                  resizeMode="cover"
                />
                <Text style={globalStyles.cardTitle}>{item.title}</Text>
                <Text style={globalStyles.cardSubtitle}>
                  {item.date} • {item.lokasi}
                </Text>
                <Text style={globalStyles.cardCount}>{item.pemateri}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </Animated.View>

      <BottomNav route={{ name: 'DashboardUser' }} navigation={navigation} />
    </View>
  )
}
