import React, { useEffect, useState } from 'react'
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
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

        const { data: userData, error: userErr } = await supabase.auth.getUser()
        if (userErr) throw userErr

        const user = userData?.user
        if (!user) {
          navigation.replace('Login')
          return
        }

        const { data, error } = await supabase
          .from('profiles')
          .select('full_name, nim, role, jurusan, semester, nohp')
          .eq('id', user.id)
          .single()

        if (error) throw error
        setProfile(data)
      } catch (e) {
        alert(e?.message || 'Gagal memuat profil')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [navigation])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigation.replace('Login')
  }

  const statusText = profile?.role === 'admin' ? 'Admin' : 'Mahasiswa Aktif'
  const displayEmail = profile?.nim ? `${profile.nim}@kampus.com` : '-'

  return (
    <View style={globalStyles.centerContainer}>
      <ScrollView
        contentContainerStyle={[globalStyles.scrollArea, { paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.glassBox}>
          <Image
            source={require('../../assets/profile_user.jpg')}
            style={globalStyles.profileImage}
          />

          <Text style={globalStyles.title}>
            {loading ? 'Memuat...' : (profile?.full_name || '-')}
          </Text>
          <Text style={globalStyles.subtitle}>{statusText}</Text>

          <View style={globalStyles.profileInfoBox}>
            <Text style={globalStyles.infoLabel}>NIM</Text>
            <Text style={globalStyles.infoValue}>{profile?.nim || '-'}</Text>

            <Text style={globalStyles.infoLabel}>Email</Text>
            <Text style={globalStyles.infoValue}>{displayEmail}</Text>

            <Text style={globalStyles.infoLabel}>Jurusan</Text>
            <Text style={globalStyles.infoValue}>{profile?.jurusan || '-'}</Text>

            <Text style={globalStyles.infoLabel}>Semester</Text>
            <Text style={globalStyles.infoValue}>
              {profile?.semester != null ? String(profile.semester) : '-'}
            </Text>

            <Text style={globalStyles.infoLabel}>No. HP</Text>
            <Text style={[globalStyles.infoValue, { marginBottom: 0 }]}>
              {profile?.nohp || '-'}
            </Text>
          </View>

          <TouchableOpacity style={[globalStyles.button, { marginTop: 25 }]} onPress={handleLogout}>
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
