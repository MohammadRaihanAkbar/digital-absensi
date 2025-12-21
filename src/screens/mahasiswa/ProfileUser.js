import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Alert,
} from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import Header from '../../components/molecules/Header'
import BottomNav from '../../components/molecules/BottomNav'

import { supabase } from '../../lib/supabase'
import { session } from '../../lib/session'

export default function ProfileUser({ navigation }) {
  const [profile, setProfile] = useState(null)
  const [isEdit, setIsEdit] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('nama, nim, jurusan, semester, no_hp')
        .eq('nim', session.nim)
        .single()

      if (error || !data) throw new Error()
      setProfile(data)
    } catch {
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }

  const simpanProfile = async () => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          nama: profile.nama,
          jurusan: profile.jurusan,
          semester: profile.semester,
          no_hp: profile.no_hp,
        })
        .eq('nim', String(profile.nim))

      if (error) throw error

      Alert.alert('Sukses', 'Profil berhasil diperbarui')
      setIsEdit(false)
    } catch (e) {
      Alert.alert('Gagal', e.message)
    }
  }

  if (loading) {
    return (
      <View style={globalStyles.centerContainer}>
        <ActivityIndicator />
      </View>
    )
  }

  return (
    <View style={globalStyles.container}>
      <Header title="Profil Saya" onLogout={() => navigation.replace('Login')} />

      <ScrollView contentContainerStyle={globalStyles.scrollPadBottom100}>
        <View style={[globalStyles.glassBox, { alignItems: 'flex-start', margin: 20 }]}>
          <Image
            source={require('../../../assets/profile_user.jpg')}
            style={globalStyles.profileImage}
          />

          {isEdit ? (
            <TextInput
              value={profile.nama}
              onChangeText={(v) => setProfile({ ...profile, nama: v })}
              style={globalStyles.input}
            />
          ) : (
            <Text style={globalStyles.title}>{profile.nama}</Text>
          )}

          <Text style={globalStyles.subtitle}>Mahasiswa</Text>

          <View style={[globalStyles.profileInfoBox, { width: '100%' }]}>
            <Text style={globalStyles.infoLabel}>NIM</Text>
            <Text style={globalStyles.infoValue}>{profile.nim}</Text>

            {['jurusan', 'semester', 'no_hp'].map((field) => (
              <View key={field}>
                <Text style={globalStyles.infoLabel}>{field.toUpperCase()}</Text>
                {isEdit ? (
                  <TextInput
                    value={String(profile[field] ?? '')}
                    onChangeText={(v) =>
                      setProfile({ ...profile, [field]: v })
                    }
                    style={globalStyles.input}
                  />
                ) : (
                  <Text style={globalStyles.infoValue}>{profile[field]}</Text>
                )}
              </View>
            ))}
          </View>

          {isEdit ? (
            <TouchableOpacity
              style={[globalStyles.button, { marginTop: 20 }]}
              onPress={simpanProfile}
            >
              <Text style={globalStyles.buttonText}>Simpan</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[globalStyles.button, { marginTop: 20 }]}
              onPress={() => setIsEdit(true)}
            >
              <Text style={globalStyles.buttonText}>Edit Profil</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[globalStyles.button, { marginTop: 15 }]}
            onPress={() => navigation.replace('DashboardUser')}
          >
            <Text style={globalStyles.buttonText}>Kembali ke Dashboard</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  )
}