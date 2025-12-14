import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import BottomNav from '../components/molecules/BottomNav'
import { supabase } from '../lib/supabase'

export default function ProfileUser({ navigation }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)

        /**
         * ❗ PENTING
         * Jangan pakai eq(), jangan pakai role, jangan pakai nim
         * RLS SUDAH menyaring user yang login
         */
        const { data, error } = await supabase
          .from('profiles')
          .select('nama, nim, jurusan, semester, no_hp')
          .limit(1)

        if (error || !data || data.length === 0) {
          throw new Error('PROFILE_NOT_FOUND')
        }

        setProfile(data[0])
      } catch (e) {
        console.log('PROFILE ERROR:', e.message)
        setProfile(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleLogout = async () => {
    await supabase.rpc('set_current_user', {
      p_nim: '',
      p_role: '',
    })
    navigation.replace('Login')
  }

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
        <Text style={globalStyles.subtitle}>Profil tidak ditemukan</Text>
      </View>
    )
  }

  return (
    <View style={globalStyles.centerContainer}>
      <ScrollView
        contentContainerStyle={[globalStyles.scrollArea, { paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.glassBox}>
          {/* FOTO */}
          <Image
            source={require('../../assets/profile_user.jpg')}
            style={globalStyles.profileImage}
          />

          {/* NAMA */}
          <Text style={globalStyles.title}>{profile.nama}</Text>
          <Text style={globalStyles.subtitle}>Mahasiswa</Text>

          {/* INFO */}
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

          {/* BUTTON */}
          <TouchableOpacity
            style={[globalStyles.button, { marginTop: 25 }]}
            onPress={handleLogout}
          >
            <Text style={globalStyles.buttonText}>Keluar Akun</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[globalStyles.button, globalStyles.buttonSecondary]}
            onPress={() => navigation.replace('DashboardUser')}
          >
            <Text style={globalStyles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  )
}
