import React, { useEffect, useState, useRef } from 'react'
import { View, Text, TouchableOpacity, Animated, Platform } from 'react-native'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles } from '../styles/globalStyles'
import Header from '../components/molecules/Header'

export default function QrScanner({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState(false)
  const [data, setData] = useState('')
  const [flash, setFlash] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current
  const cameraRef = useRef(null)

  // animasi masuk
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }, [])

  // Kalau dijalankan di web
  if (Platform.OS === 'web') {
    return (
      <View style={globalStyles.container}>
        <Header title="QR Scanner" onLogout={() => navigation.replace('Login')} />
        <View style={globalStyles.glassBox}>
          <Text style={globalStyles.title}>QR Scanner tidak tersedia di browser</Text>
          <Text style={globalStyles.subtitle}>Gunakan aplikasi ini di HP dengan Expo Go</Text>
        </View>
      </View>
    )
  }

  // Menunggu izin
  if (!permission) {
    return <Text>Memeriksa izin kamera...</Text>
  }

  // Jika belum diberikan izin
  if (!permission.granted) {
    return (
      <View style={globalStyles.container}>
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

  // Callback ketika QR ter-scan
  const handleBarCodeScanned = ({ data }) => {
    if (!scanned) {
      setScanned(true)
      setData(data)
    }
  }

  // Nyalain / matiin flash
  const toggleFlash = () => setFlash((prev) => !prev)

  return (
    <Animated.View style={[globalStyles.container, { opacity: fadeAnim }]}>
      <Header title="QR Scanner" onLogout={() => navigation.replace('Login')} />

      <View style={{ flex: 1, width: '100%', borderRadius: 10, overflow: 'hidden' }}>
        <CameraView
          ref={cameraRef}
          style={{ flex: 1 }}
          facing="back"
          enableTorch={flash}
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        />
      </View>

      {scanned && (
        <View style={{ alignItems: 'center', marginTop: 15 }}>
          <Text style={globalStyles.resultText}>Data: {data}</Text>
          <TouchableOpacity
            style={[globalStyles.button, { marginTop: 10 }]}
            onPress={() => setScanned(false)}
          >
            <Text style={globalStyles.buttonText}>Scan Lagi</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 }}>
        <TouchableOpacity
          style={[globalStyles.button, { flexDirection: 'row', alignItems: 'center' }]}
          onPress={toggleFlash}
        >
          <Ionicons name={flash ? 'flash' : 'flash-off'} size={20} color="#fff" />
          <Text style={[globalStyles.buttonText, { marginLeft: 5 }]}>
            {flash ? 'Matikan Flash' : 'Nyalakan Flash'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { flexDirection: 'row', alignItems: 'center' }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
          <Text style={[globalStyles.buttonText, { marginLeft: 5 }]}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  )
}