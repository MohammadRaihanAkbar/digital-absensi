import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/molecules/Header';
import QRCode from 'react-native-qrcode-svg';

export default function QrGenerator({ navigation }) {
  const [text, setText] = useState('');

  return (
    <View style={globalStyles.container}>
      <Header title="QR Generator" onLogout={() => navigation.replace('Login')} />

      <View style={globalStyles.centerContainer}>
        <View style={globalStyles.glassBox}>
          <Text style={globalStyles.title}>Buat QR Code</Text>
          <Text style={globalStyles.subtitle}>
            Ketik teks di bawah ini untuk melihat QR secara langsung.
          </Text>

          {/* Input teks */}
          <TextInput
            placeholder="Masukkan teks di sini..."
            placeholderTextColor="rgba(255,255,255,0.4)"
            style={[globalStyles.input, { marginVertical: 20 }]}
            value={text}
            onChangeText={setText}
          />

          {/* QR Preview */}
          <View style={{ alignItems: 'center', marginBottom: 30 }}>
            {text.trim() ? (
              <QRCode
                value={text}
                size={200}
                color="white"
                backgroundColor="transparent"
              />
            ) : (
              <Text style={{ color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
                QR akan muncul di sini...
              </Text>
            )}
          </View>

          {/* Tombol Simpan (sebenarnya goBack) */}
          <TouchableOpacity
            style={[globalStyles.button, { backgroundColor: '#2563EB' }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={globalStyles.buttonText}>Simpan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
