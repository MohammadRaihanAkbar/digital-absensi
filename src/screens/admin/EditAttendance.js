import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView, Image } from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import { supabase } from '../../lib/supabase'
import Header from '../../components/molecules/Header'
import { Ionicons } from '@expo/vector-icons'

export default function EditAttendance({ route, navigation }) {
    const { attendance, onUpdate } = route.params
    const [nama, setNama] = useState(attendance.nama)
    const [nim, setNim] = useState(attendance.nim)
    const [loading, setLoading] = useState(false)

    const handleUpdate = async () => {
        if (!nama || !nim) {
            Alert.alert('Error', 'Nama dan NIM wajib diisi')
            return
        }

        setLoading(true)
        try {
            const { error } = await supabase
                .from('attendances')
                .update({ nama, nim })
                .eq('attendance_id', attendance.attendance_id)

            if (error) throw error

            Alert.alert('Sukses', 'Data absensi berhasil diperbarui')
            if (onUpdate) onUpdate()
            navigation.goBack()
        } catch (e) {
            Alert.alert('Gagal', e.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <View style={globalStyles.container}>
            <Header title="Edit Absensi" onLogout={() => navigation.replace('Login')} />

            <ScrollView contentContainerStyle={globalStyles.scrollArea}>
                <View style={globalStyles.glassBox}>
                    <Text style={globalStyles.title}>Edit Data Mahasiswa</Text>

                    {attendance.foto_bukti && (
                        <Image source={{ uri: attendance.foto_bukti }} style={styles.previewImage} />
                    )}

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nama Lengkap</Text>
                        <View style={styles.inputWrapper}>
                            <Ionicons name="person-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                value={nama}
                                onChangeText={setNama}
                                placeholder="Nama Mahasiswa"
                                placeholderTextColor="#64748B"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>NIM</Text>
                        <View style={styles.inputWrapper}>
                            <Ionicons name="card-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                value={nim}
                                onChangeText={setNim}
                                placeholder="NIM Mahasiswa"
                                placeholderTextColor="#64748B"
                                keyboardType="number-pad"
                            />
                        </View>
                    </View>

                    <TouchableOpacity
                        style={[globalStyles.button, loading && { opacity: 0.7 }]}
                        onPress={handleUpdate}
                        disabled={loading}
                    >
                        <Text style={globalStyles.buttonText}>
                            {loading ? 'MENYIMPAN...' : 'SIMPAN PERUBAHAN'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[globalStyles.button, { backgroundColor: '#64748B', marginTop: 12 }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={globalStyles.buttonText}>BATAL</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    previewImage: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 20,
        backgroundColor: '#1E293B',
    },
    inputGroup: {
        width: '100%',
        marginBottom: 16,
    },
    label: {
        color: '#94A3B8',
        fontSize: 14,
        marginBottom: 8,
        fontWeight: '600',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        borderRadius: 12,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: 50,
        color: '#FFFFFF',
        fontSize: 15,
    },
})
