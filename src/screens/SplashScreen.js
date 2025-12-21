import React, { useEffect, useRef } from 'react'
import {
  View,
  Text,
  Image,
  Animated,
  StyleSheet,
  Dimensions,
  StatusBar,
  Platform,
  Easing,
  ActivityIndicator
} from 'react-native'

const { width, height } = Dimensions.get('window')

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const scaleAnim = useRef(new Animated.Value(0.5)).current
  const slideAnim = useRef(new Animated.Value(30)).current
  const rotateAnim = useRef(new Animated.Value(0)).current
  const glowAnim = useRef(new Animated.Value(1)).current

  useEffect(() => {
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1200,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()

    // Continuous glow pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1.5,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start()

    const timer = setTimeout(() => {
      navigation.replace('Login')
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-10deg', '0deg'],
  })

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B1120" />

      {/* Background Decorative Elements */}
      <View style={[styles.circle, { top: -80, left: -80, backgroundColor: '#1E293B', opacity: 0.3 }]} />
      <View style={[styles.circle, { bottom: -120, right: -120, width: 350, height: 350, backgroundColor: '#1E293B', opacity: 0.2 }]} />
      <View style={[styles.accent, { top: height * 0.2, right: 40 }]} />
      <View style={[styles.accent, { bottom: height * 0.2, left: 40, width: 6, height: 6 }]} />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { rotate: spin }
            ]
          }
        ]}
      >
        <View style={styles.logoContainer}>
          <Animated.View
            style={[
              styles.glow,
              {
                transform: [{ scale: glowAnim }],
                opacity: glowAnim.interpolate({
                  inputRange: [1, 1.5],
                  outputRange: [0.3, 0.1]
                })
              }
            ]}
          />
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
          />
        </View>

        <Animated.View style={{ transform: [{ translateY: slideAnim }], alignItems: 'center' }}>
          <Text style={styles.title}>Digital Absensi</Text>
          <View style={styles.divider} />
          <Text style={styles.tagline}>Modern • Cepat • Efisien</Text>
        </Animated.View>
      </Animated.View>

      <View style={styles.footer}>
        <ActivityIndicator color="#3B82F6" size="small" style={{ marginBottom: 12 }} />
        <Text style={styles.footerText}>MEMUAT SISTEM...</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1120',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
  },
  accent: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3B82F6',
    opacity: 0.4,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    position: 'relative',
    marginBottom: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 50,
    elevation: 25,
  },
  logo: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 1.5,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-condensed',
  },
  divider: {
    width: 40,
    height: 3,
    backgroundColor: '#3B82F6',
    borderRadius: 2,
    marginVertical: 12,
  },
  tagline: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    letterSpacing: 4,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
  },
  footerText: {
    color: '#334155',
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: '700',
  },
})
