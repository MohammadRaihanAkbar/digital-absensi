import React from 'react'
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import BottomNav from '../components/molecules/BottomNav'

export default function ProfileUser({ navigation }) {
  const user = {
    nama: 'Cevi Maulana',
    email: 'user@absen.com',
    jurusan: 'Informatika',
    semester: '5',
    nohp: '0812-3456-7890',
    status: 'Mahasiswa Aktif',
    foto: require('../../assets/profile_admin.jpg'),
  }

  return (
    <View style={globalStyles.centerContainer}>
      <ScrollView
        contentContainerStyle={[globalStyles.scrollArea, { paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Glass Box Utama */}
        <View style={globalStyles.glassBox}>
          {/* Foto Profil */}
          <Image
            source={user.foto}
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              borderWidth: 3,
              borderColor: '#2563EB',
              marginBottom: 15,
            }}
          />

          {/* Nama dan Status */}
          <Text style={globalStyles.title}>{user.nama}</Text>
          <Text style={globalStyles.subtitle}>{user.status}</Text>

          {/* Informasi Detail */}
          <View
            style={{
              width: '100%',
              marginTop: 20,
              backgroundColor: 'rgba(255,255,255,0.05)',
              borderRadius: 12,
              padding: 15,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.1)',
            }}
          >
            <Text style={{ color: '#A9B3C1', fontSize: 13 }}>Email</Text>
            <Text style={{ color: 'white', fontSize: 15, marginBottom: 8 }}>{user.email}</Text>

            <Text style={{ color: '#A9B3C1', fontSize: 13 }}>Jurusan</Text>
            <Text style={{ color: 'white', fontSize: 15, marginBottom: 8 }}>{user.jurusan}</Text>

            <Text style={{ color: '#A9B3C1', fontSize: 13 }}>Semester</Text>
            <Text style={{ color: 'white', fontSize: 15, marginBottom: 8 }}>{user.semester}</Text>

            <Text style={{ color: '#A9B3C1', fontSize: 13 }}>No. HP</Text>
            <Text style={{ color: 'white', fontSize: 15 }}>{user.nohp}</Text>
          </View>

          {/* Tombol Aksi */}
          <TouchableOpacity
            style={[globalStyles.button, { marginTop: 25 }]}
            onPress={() => navigation.replace('Login')}
          >
            <Text style={globalStyles.buttonText}>Keluar Akun</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[globalStyles.button, { backgroundColor: 'gray', marginTop: 10 }]}
            onPress={() => navigation.replace('DashboardAdmin')}
          >
            <Text style={globalStyles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav />
    </View>
  )
}
