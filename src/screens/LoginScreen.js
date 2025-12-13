import React, { useState, useEffect, useRef } from 'react'
import { View, Text, TextInput, TouchableOpacity, Animated, Image } from 'react-native'
import { globalStyles } from '../styles/globalStyles'
import { supabase } from '../lib/supabase'

export default function LoginScreen({ navigation }) {
  const [nim, setNim] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start()
  }, [fadeAnim])

  const handleLogin = async () => {
    if (!nim.trim() || !password) {
      alert('NIM dan password wajib diisi')
      return
    }

    setLoading(true)
    try {
      // Karena kamu bikin user di Auth sebagai: NIM@kampus.com
      const email = `${nim.trim()}@kampus.com`

      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({ email, password })

      if (authError) throw authError
      if (!authData?.user?.id) throw new Error('Login gagal: user tidak ditemukan')

      const userId = authData.user.id

      // Ambil role dari tabel profiles
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role, full_name, nim')
        .eq('id', userId)
        .single()

      if (profileError) throw profileError
      if (!profile?.role) throw new Error('Role tidak ditemukan di profiles')

      if (profile.role === 'admin') navigation.replace('DashboardAdmin')
      else navigation.replace('DashboardUser')
    } catch (err) {
      alert(err?.message || 'Login gagal')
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
          style={globalStyles.input}
          placeholder="NIM"
          placeholderTextColor="#ccc"
          value={nim}
          onChangeText={setNim}
          autoCapitalize="none"
          keyboardType="number-pad"
        />

        <TextInput
          style={globalStyles.input}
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
