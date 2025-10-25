import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { globalStyles } from '../styles/globalStyles'

export default function TambahAcara({ route, navigation }) {
  const editData = route.params?.editData
  const [title, setTitle] = useState(editData?.title || '')
  const [date, setDate] = useState(editData?.date || '')
  const [lokasi, setLokasi] = useState(editData?.lokasi || '')
  const [pemateri, setPemateri] = useState(editData?.pemateri || '')

  return (
    <View style={globalStyles.centerContainer}>
      <View style={globalStyles.glassBox}>
        <Text style={globalStyles.title}>
          {editData ? 'Edit Acara' : 'Tambah Acara Baru'}
        </Text>

        <TextInput
          style={globalStyles.input}
          placeholder="Judul Acara"
          placeholderTextColor="#ccc"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Tanggal"
          placeholderTextColor="#ccc"
          value={date}
          onChangeText={setDate}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Lokasi"
          placeholderTextColor="#ccc"
          value={lokasi}
          onChangeText={setLokasi}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Pemateri"
          placeholderTextColor="#ccc"
          value={pemateri}
          onChangeText={setPemateri}
        />

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={globalStyles.buttonText}>
            {editData ? 'Simpan Perubahan' : 'Tambah Acara'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { backgroundColor: '#64748B', marginTop: 10 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={globalStyles.buttonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
