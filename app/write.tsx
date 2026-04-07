import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';


const STORAGE_KEY = 'draft_catatan';

export default function WriteNoteScreen(): React.ReactElement {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [date] = useState<string>(new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }));

  const handleSave = async (): Promise<void> => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Peringatan', 'Judul atau isi catatan tidak boleh kosong!');
      return;
    }

    try {
      const existingNote = await AsyncStorage.getItem(STORAGE_KEY);
      const timestamp = new Date().toLocaleString('id-ID');
      const noteTitle = title.trim() || 'Catatan Tanpa Judul';
      const newEntry = `[${timestamp}] ${noteTitle}:\n${content}\n\n`;
      const updatedNote = newEntry + (existingNote || '');
      
      await AsyncStorage.setItem(STORAGE_KEY, updatedNote);
      Alert.alert('Sukses', 'Catatan berhasil disimpan!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan catatan.');
    }
  };

  const handleBack = (): void => {
    if (title.trim() || content.trim()) {
      Alert.alert(
        'Batal',
        'Apakah Anda ingin membuang perubahan?',
        [
          { text: 'Tetap di sini', style: 'cancel' },
          { text: 'Buang', style: 'destructive', onPress: () => router.back() }
        ]
      );
    } else {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tulis Catatan</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveText}>Simpan</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Meta Info */}
          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar-outline" size={16} color="#2563eb" />
              <Text style={styles.metaText}>{date}</Text>
            </View>
            <TouchableOpacity style={styles.metaItem}>
              <Ionicons name="pricetag-outline" size={16} color="#2563eb" />
              <Text style={styles.metaText}>Tambah Tag</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Title Input */}
          <TextInput
            style={styles.titleInput}
            placeholder="Judul Catatan"
            placeholderTextColor="#d1d5db"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />

          {/* Content Input */}
          <TextInput
            style={styles.contentInput}
            placeholder="Mulai mengetik ide kamu di sini ..."
            placeholderTextColor="#d1d5db"
            value={content}
            onChangeText={setContent}
            multiline={true}
            textAlignVertical="top"
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Nav */}
    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1f2937',
  },
  saveText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2563eb',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  metaText: {
    fontSize: 13,
    color: '#2563eb',
    fontWeight: '500',
  },
  divider: {
    height: 2,
    backgroundColor: '#2563eb',
    width: 40,
    marginTop: 20,
    marginBottom: 16,
    borderRadius: 1,
  },
  titleInput: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    paddingVertical: 8,
    marginBottom: 16,
  },
  contentInput: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 26,
    minHeight: 300,
    paddingTop: 8,
  },
});