import React, { useEffect, useState, useRef } from 'react'
import { View, Text, TouchableOpacity, Animated, Platform, StyleSheet } from 'react-native'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'

export default function QrScanner({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState(false)
  const [flash, setFlash] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current
  const scanLineAnim = useRef(new Animated.Value(0)).current
  const cameraRef = useRef(null)

  // animasi fade-in
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }, [])

  // animasi garis scanner
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scanLineAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start()
  }, [])

  const scanLineTranslateY = scanLineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 250],
  })

  // Jika dijalankan di WEB
  if (Platform.OS === 'web') {
    return (
      <View style={globalStyles.centerContainer}>
        <Header title="QR Scanner" onLogout={() => navigation.replace('Login')} />
        <View style={globalStyles.glassBox}>
          <Text style={globalStyles.title}>QR Scanner Tidak Tersedia di Browser</Text>
          <Text style={globalStyles.subtitle}>
            Silakan gunakan aplikasi ini di HP menggunakan Expo Go.
          </Text>

          <TouchableOpacity
            style={[globalStyles.button, { flexDirection: 'row', alignItems: 'center', marginTop: 15 }]}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color="#fff" />
            <Text style={[globalStyles.buttonText, { marginLeft: 6 }]}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  if (!permission) return <Text>Memeriksa izin kamera...</Text>

  if (!permission.granted) {
    return (
      <View style={globalStyles.centerContainer}>
        <Header title="QR Scanner" onLogout={() => navigation.replace('Login')} />
        <View style={globalStyles.glassBox}>
          <Text style={globalStyles.title}>Izin kamera belum diberikan</Text>
          <TouchableOpacity style={globalStyles.button} onPress={requestPermission}>
            <Text style={globalStyles.buttonText}>Izinkan Kamera</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  const handleBarCodeScanned = ({ data }) => {
    if (!scanned) {
      setScanned(true)
      navigation.navigate('BuktiAbsen', { token: data })
    }
  }

  const toggleFlash = () => setFlash((prev) => !prev)

  return (
    <Animated.View style={[globalStyles.container, { opacity: fadeAnim, paddingBottom: 20 }]}>
      <Header title="QR Scanner" onLogout={() => navigation.replace('Login')} />

      <View style={styles.cameraWrapper}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
          enableTorch={flash}
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        />
        {!scanned && (
          <Animated.View
            style={[styles.scanLine, { transform: [{ translateY: scanLineTranslateY }] }]}
          />
        )}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={[globalStyles.button, styles.actionButton]} onPress={toggleFlash}>
          <Ionicons name={flash ? 'flash' : 'flash-off'} size={20} color="#fff" />
          <Text style={[globalStyles.buttonText, { marginLeft: 5 }]}>
            {flash ? 'Matikan Flash' : 'Nyalakan Flash'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, styles.actionButton]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
          <Text style={[globalStyles.buttonText, { marginLeft: 5 }]}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  cameraWrapper: {
    width: '90%',
    aspectRatio: 1,
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  camera: { flex: 1 },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#38BDF8',
    opacity: 0.8,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 25,
    width: '90%',
    alignSelf: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '45%',
  },
})
