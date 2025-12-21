import React, { useState, useCallback } from 'react'
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useFocusEffect } from '@react-navigation/native'
import { globalStyles } from '../../styles/globalStyles'
import { supabase } from '../../lib/supabase'
import Header from '../../components/molecules/Header'
import BottomNav from '../../components/molecules/BottomNav'

export default function ManageStudents({ navigation }) {
    const [students, setStudents] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchStudents = async () => {
        setLoading(true)
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('role', 'mahasiswa') // Filter role mahasiswa
                .order('nama', { ascending: true })

            if (error) throw error
            setStudents(data)
        } catch (err) {
            Alert.alert('Error', err.message)
        } finally {
            setLoading(false)
        }
    }

    useFocusEffect(useCallback(() => { fetchStudents() }, []))

    const handleDelete = (student) => {
        Alert.alert(
            'Hapus Mahasiswa',
            `Yakin ingin menghapus ${student.nama}?`,
            [
                { text: 'Batal', style: 'cancel' },
                {
                    text: 'Hapus',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const { error } = await supabase
                                .from('profiles')
                                .delete()
                                .eq('nim', student.nim)

                            if (error) throw error
                            Alert.alert('Sukses', 'Mahasiswa berhasil dihapus')
                            fetchStudents()
                        } catch (err) {
                            Alert.alert('Gagal', err.message)
                        }
                    }
                }
            ]
        )
    }

    const renderItem = ({ item }) => (
        <View style={globalStyles.studentCard}>
            <View style={{ flex: 1 }}>
                <Text style={globalStyles.studentName}>{item.nama}</Text>
                <Text style={globalStyles.studentNim}>{item.nim}</Text>
                <Text style={[globalStyles.cardSubtitle, { fontSize: 12, marginTop: 4 }]}>{item.jurusan} • Sem {item.semester}</Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                    style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', padding: 8, borderRadius: 10 }}
                    onPress={() => navigation.navigate('FormStudent', { student: item })}
                >
                    <Ionicons name="create-outline" size={18} color="#3B82F6" />
                </TouchableOpacity>

                <TouchableOpacity
                    style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: 8, borderRadius: 10 }}
                    onPress={() => handleDelete(item)}
                >
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                </TouchableOpacity>
            </View>
        </View>
    )

    return (
        <View style={globalStyles.container}>
            <Header title="Kelola Mahasiswa" onLogout={() => navigation.navigate('Login')} />

            <View style={[globalStyles.flex1, { padding: 20 }]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <Text style={[globalStyles.title, { marginBottom: 0 }]}>Mahasiswa</Text>
                    <TouchableOpacity
                        style={[globalStyles.button, { width: 'auto', paddingHorizontal: 15, marginTop: 0 }]}
                        onPress={() => navigation.navigate('FormStudent')}
                    >
                        <Text style={globalStyles.buttonText}>+ Tambah</Text>
                    </TouchableOpacity>
                </View>

                {loading ? (
                    <ActivityIndicator size="large" color="#3B82F6" />
                ) : (
                    <FlatList
                        data={students}
                        keyExtractor={(item) => item.nim}
                        renderItem={renderItem}
                        ListEmptyComponent={
                            <Text style={[globalStyles.subtitle, { marginTop: 20 }]}>Belum ada data mahasiswa.</Text>
                        }
                        contentContainerStyle={{ paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </View>
            <BottomNav />
        </View>
    )
}
