import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import BottomNav from '../components/molecules/BottomNav'
import { supabase } from '../lib/supabase'
import { session } from '../lib/session'

export default function ProfileAdmin({ navigation }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)

        // 🔥 AMBIL ADMIN YANG SEDANG LOGIN
        const { data, error } = await supabase
          .from('profiles')
          .select('nama, nim, jurusan, semester, no_hp')
          .eq('nim', session.nim)
          .single()

        if (error || !data) {
          throw new Error('ADMIN_NOT_FOUND')
        }

        setProfile(data)
      } catch (e) {
        Alert.alert('Alert', 'Profil admin tidak ditemukan')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  if (loading) {
    return (
      <View style={globalStyles.centerContainer}>
        <ActivityIndicator />
      </View>
    )
  }

  if (!profile) {
    return (
      <View style={globalStyles.centerContainer}>
        <Text style={globalStyles.subtitle}>Profil admin tidak ditemukan</Text>
      </View>
    )
  }

  return (
    <View style={globalStyles.centerContainer}>
      <ScrollView
        contentContainerStyle={[
          globalStyles.scrollArea,
          globalStyles.scrollPadBottom100,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.glassBox}>
          <Image
            source={require('../../assets/profile_admin.jpg')}
            style={globalStyles.profileImage}
          />

          <Text style={globalStyles.title}>{profile.nama}</Text>
          <Text style={globalStyles.subtitle}>Admin</Text>

          <View style={globalStyles.profileInfoBox}>
            <Text style={globalStyles.infoLabel}>NIM</Text>
            <Text style={globalStyles.infoValue}>{profile.nim}</Text>

            <Text style={globalStyles.infoLabel}>Jurusan</Text>
            <Text style={globalStyles.infoValue}>{profile.jurusan}</Text>

            <Text style={globalStyles.infoLabel}>Semester</Text>
            <Text style={globalStyles.infoValue}>{profile.semester}</Text>

            <Text style={globalStyles.infoLabel}>No. HP</Text>
            <Text style={globalStyles.infoValue}>{profile.no_hp}</Text>
          </View>

          <TouchableOpacity
            style={[globalStyles.button, globalStyles.mt20]}
            onPress={() => navigation.replace('Login')}
          >
            <Text style={globalStyles.buttonText}>Keluar Akun</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[globalStyles.button, globalStyles.buttonSecondary]}
            onPress={() => navigation.replace('DashboardAdmin')}
          >
            <Text style={globalStyles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  )
}
