import React, { useState } from 'react'
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    ScrollView,
} from 'react-native'
import { globalStyles } from '../../styles/globalStyles'
import { supabase } from '../../lib/supabase'

export default function FormStudent({ route, navigation }) {
    const student = route.params?.student || null
    const isEdit = !!student

    const [nim, setNim] = useState(student?.nim || '')
    const [nama, setNama] = useState(student?.nama || '')
    const [password, setPassword] = useState(student?.password || '')
    const [jurusan, setJurusan] = useState(student?.jurusan || '')
    const [semester, setSemester] = useState(student?.semester ? String(student.semester) : '')
    const [noHp, setNoHp] = useState(student?.no_hp || '')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!nim || !nama || !password) {
            Alert.alert('Error', 'NIM, Nama, dan Password wajib diisi')
            return
        }

        setLoading(true)
        try {
            const payload = {
                nim,
                nama,
                password,
                jurusan,
                semester: semester ? parseInt(semester) : null,
                no_hp: noHp,
                role: 'mahasiswa' // Default role
            }

            if (isEdit) {
                // Update
                const { error } = await supabase
                    .from('profiles')
                    .update(payload)
                    .eq('nim', student.nim) // PK biasanya NIM

                if (error) throw error
                Alert.alert('Sukses', 'Data mahasiswa diperbarui')
            } else {
                // Insert
                // Cek dulu apakah NIM sudah ada
                const { data: existing } = await supabase
                    .from('profiles')
                    .select('nim')
                    .eq('nim', nim)
                    .single()

                if (existing) {
                    throw new Error('NIM sudah terdaftar')
                }

                const { error } = await supabase
                    .from('profiles')
                    .insert(payload)

                if (error) throw error
                Alert.alert('Sukses', 'Mahasiswa berhasil ditambahkan')
            }

            navigation.goBack()
        } catch (err) {
            Alert.alert('Gagal', err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <View style={globalStyles.centerContainer}>
            <View style={globalStyles.glassBox}>
                <Text style={globalStyles.title}>
                    {isEdit ? 'Edit Mahasiswa' : 'Tambah Mahasiswa'}
                </Text>

                <ScrollView showsVerticalScrollIndicator={false} style={{ width: '100%' }}>
                    <Text style={globalStyles.formLabel}>NIM *</Text>
                    <TextInput
                        style={[globalStyles.input, { color: '#fff' }, isEdit && { opacity: 0.6 }]}
                        value={nim}
                        onChangeText={setNim}
                        placeholder="Contoh: 12345678"
                        placeholderTextColor="#ccc"
                        keyboardType="number-pad"
                        editable={!isEdit} // NIM tidak boleh ganti kalau edit (karena PK)
                    />

                    <Text style={globalStyles.formLabel}>Nama Lengkap *</Text>
                    <TextInput
                        style={[globalStyles.input, { color: '#fff' }]}
                        value={nama}
                        onChangeText={setNama}
                        placeholder="Nama Mahasiswa"
                        placeholderTextColor="#ccc"
                    />

                    <Text style={globalStyles.formLabel}>Password *</Text>
                    <TextInput
                        style={[globalStyles.input, { color: '#fff' }]}
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Password Login"
                        placeholderTextColor="#ccc"
                        secureTextEntry={false} // Biar admin bisa lihat/set password
                    />

                    <Text style={globalStyles.formLabel}>Jurusan</Text>
                    <TextInput
                        style={[globalStyles.input, { color: '#fff' }]}
                        value={jurusan}
                        onChangeText={setJurusan}
                        placeholder="Contoh: Teknik Informatika"
                        placeholderTextColor="#ccc"
                    />

                    <Text style={globalStyles.formLabel}>Semester</Text>
                    <TextInput
                        style={[globalStyles.input, { color: '#fff' }]}
                        value={semester}
                        onChangeText={setSemester}
                        placeholder="Contoh: 5"
                        placeholderTextColor="#ccc"
                        keyboardType="number-pad"
                    />

                    <Text style={globalStyles.formLabel}>No. HP</Text>
                    <TextInput
                        style={[globalStyles.input, { color: '#fff' }]}
                        value={noHp}
                        onChangeText={setNoHp}
                        placeholder="0812..."
                        placeholderTextColor="#ccc"
                        keyboardType="phone-pad"
                    />

                    <TouchableOpacity
                        style={[globalStyles.button, loading && { opacity: 0.7 }]}
                        onPress={handleSubmit}
                        disabled={loading}
                    >
                        <Text style={globalStyles.buttonText}>
                            {loading ? 'Menyimpan...' : 'Simpan'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[globalStyles.button, globalStyles.buttonSecondary, { marginTop: 10 }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={globalStyles.buttonText}>Batal</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </View>
    )
}
