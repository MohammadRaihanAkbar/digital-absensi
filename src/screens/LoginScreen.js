import React, { useState, useEffect, useRef } from 'react'
import { View, Text, TextInput, TouchableOpacity, Animated, Image } from 'react-native'
import { globalStyles } from '../styles/globalStyles'

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const fadeAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start()
  }, [fadeAnim])

  const handleLogin = () => {
    if (email === 'admin@absen.com') {
      navigation.replace('DashboardAdmin')
    } else {
      navigation.replace('DashboardUser')
    }
  }

  return (
    <Animated.View style={[globalStyles.container, { opacity: fadeAnim }]}>
      <View style={globalStyles.glassBox}>
        <Image
          source={require('../../assets/logo.png')}
          style={globalStyles.logoImage}
        />
        <Text style={globalStyles.title}>Digital Absensi</Text>

        <TextInput
          style={globalStyles.input}
          placeholder="Email"
          placeholderTextColor="#ccc"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Password"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={globalStyles.button} onPress={handleLogin}>
          <Text style={globalStyles.buttonText}>Masuk</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  )
}
