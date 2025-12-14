import React, { useState, useEffect, useRef } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  Image,
  Alert,
} from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import { supabase } from '../lib/supabase'
import { session } from '../lib/session'

export default function LoginScreen({ navigation }) {
  const [nim, setNim] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start()
  }, [])

  const handleLogin = async () => {
    if (!nim || !password) {
      Alert.alert('Error', 'NIM dan password wajib diisi')
      return
    }

    setLoading(true)

    try {
      // 🔑 LOGIN MANUAL LANGSUNG KE PROFILES
      const { data: user, error } = await supabase
        .from('profiles')
        .select('nim, role, password')
        .eq('nim', nim)
        .single()

      if (error || !user) {
        throw new Error('NIM tidak ditemukan')
      }

      if (user.password !== password) {
        throw new Error('Password salah')
      }

      // ✅ SIMPAN SESSION GLOBAL (INI KUNCI)
      session.nim = user.nim
      session.role = user.role

      // ✅ PINDAH SESUAI ROLE
      navigation.replace(
        user.role === 'admin'
          ? 'DashboardAdmin'
          : 'DashboardUser'
      )

    } catch (err) {
      Alert.alert('Login gagal', err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Animated.View style={[globalStyles.centerContainer, { opacity: fadeAnim }]}>
      <View style={globalStyles.glassBox}>
        <Image
          source={require('../../assets/logo.png')}
          style={globalStyles.logoImage}
        />

        <Text style={globalStyles.title}>Digital Absensi</Text>

        <TextInput
          style={[globalStyles.input, { color: '#fff' }]}
          placeholder="NIM"
          placeholderTextColor="#ccc"
          keyboardType="number-pad"
          value={nim}
          onChangeText={setNim}
        />

        <TextInput
          style={[globalStyles.input, { color: '#fff' }]}
          placeholder="Password"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[globalStyles.button, loading && { opacity: 0.7 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={globalStyles.buttonText}>
            {loading ? 'Masuk...' : 'Masuk'}
          </Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  )
}
