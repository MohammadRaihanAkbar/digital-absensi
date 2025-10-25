import React, { useEffect } from 'react'
import { View, Text, Image, Animated } from 'react-native'
import { globalStyles } from '../styles/globalStyles'

export default function SplashScreen({ navigation }) {
  const fadeAnim = new Animated.Value(0)

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start()

    const timer = setTimeout(() => {
      navigation.replace('Login')
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <Animated.View style={[globalStyles.centerContainer, { opacity: fadeAnim }]}>
      <View style={globalStyles.centerBox}>
        <Image
          source={require('../../assets/logo.png')}
          style={globalStyles.logoImage}
        />
        <Text style={globalStyles.title}>Digital Absensi</Text>
        <Text style={globalStyles.subtitle}>Modern. Cepat. Efisien.</Text>
      </View>
    </Animated.View>
  )
}
