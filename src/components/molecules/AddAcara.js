import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'

export default function AddAcara({ onAdd }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [lokasi, setLokasi] = useState('')
  const [pemateri, setPemateri] = useState('')
  const [deskripsi, setDeskripsi] = useState('')

  const handleSubmit = () => {
    if (!title || !date) return
    const newEvent = { id: Date.now(), title, date, lokasi, pemateri, deskripsi }
    onAdd(newEvent)
    setTitle('')
    setDate('')
    setLokasi('')
    setPemateri('')
    setDeskripsi('')
  }

  return (
    <View style={[globalStyles.glassBox, { marginTop: 20 }]}>
      <Text style={globalStyles.title}>Tambah Acara Baru</Text>

      <TextInput
        style={globalStyles.input}
        placeholder="Judul Acara"
        placeholderTextColor="#ccc"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={globalStyles.input}
        placeholder="Tanggal (misal: 20 Okt 2025)"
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
      <TextInput
        style={[globalStyles.input, { height: 80 }]}
        placeholder="Deskripsi"
        placeholderTextColor="#ccc"
        multiline
        value={deskripsi}
        onChangeText={setDeskripsi}
      />

      <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
        <Text style={globalStyles.buttonText}>Simpan Acara</Text>
      </TouchableOpacity>
    </View>
  )
}
