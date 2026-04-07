import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import BottomNav from '../../components/BottomNav';
import SideDrawer from '../../components/SideDrawer';

const STORAGE_KEY = 'draft_catatan';

interface NoteItem {
  id: string;
  title: string;
  category: string;
  date: string;
  preview: string;
  fullText: string;
}

export default function MyNotesScreen(): React.ReactElement {
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [drawerVisible, setDrawerVisible] = useState<boolean>(false);

  const parseNotes = (rawText: string): NoteItem[] => {
    if (!rawText) return [];
    
    const entries = rawText.split('\n\n').filter(entry => entry.trim());
    const items: NoteItem[] = [];
    
    entries.forEach((entry, index) => {
      const dateMatch = entry.match(/\[(.*?)\]/);
      const date = dateMatch ? dateMatch[1] : new Date().toLocaleDateString('id-ID');
      const cleanText = entry.replace(/\[.*?\]\s*/, '');
      
      const firstColonIndex = cleanText.indexOf(':');
      let title = '';
      let preview = '';
      
      if (firstColonIndex !== -1) {
        title = cleanText.substring(0, firstColonIndex).trim().substring(0, 30);
        const content = cleanText.substring(firstColonIndex + 1).trim();
        preview = content.substring(0, 80) + (content.length > 80 ? '...' : '');
      } else {
        title = cleanText.substring(0, 30) || `Catatan ${index + 1}`;
        preview = cleanText.substring(30, 110) + (cleanText.length > 110 ? '...' : '');
      }
      
      items.push({
        id: `note-${index}-${Date.now()}`,
        title: title || `Catatan ${index + 1}`,
        category: index % 2 === 0 ? 'STRATEGY' : 'PROJECT',
        date: (date || '').split(',')[0] || new Date().toLocaleDateString('id-ID'),
        preview: preview || cleanText.substring(0, 80),
        fullText: cleanText,
      });
    });
    
    return items.length > 0 ? items : [];
  };

  const loadData = async (): Promise<void> => {
    try {
      const storedNote = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedNote) {
        const parsed = parseNotes(storedNote);
        setNotes(parsed);
      } else {
        setNotes([]);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const renderNoteCard = (note: NoteItem, index: number) => (
    <View key={note.id} style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{note.category}</Text>
        </View>
        <Text style={styles.dateText}>{note.date}</Text>
      </View>
      <Text style={styles.cardTitle}>{note.title}</Text>
      <Text style={styles.cardPreview}>{note.preview}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => setDrawerVisible(true)}
        >
          <Ionicons name="menu" size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SmartNote</Text>
        <View style={styles.avatar}>
          <Ionicons name="person" size={20} color="#fff" />
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Catatanku</Text>
          <Text style={styles.subtitle}>You have {notes.length} active thoughts today.</Text>
        </View>

        {/* Notes List */}
        <View style={styles.notesList}>
          {notes.length > 0 ? (
            notes.map((note, index) => renderNoteCard(note, index))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Belum ada catatan</Text>
              <Text style={styles.emptySubtext}>Simpan quote dari inspirasi untuk melihatnya di sini</Text>
            </View>
          )}
        </View>
        
        {/* Bottom padding for nav */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Side Drawer */}
      <SideDrawer 
        visible={drawerVisible} 
        onClose={() => setDrawerVisible(false)} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#f8fafc',
  },
  menuButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  titleSection: {
    marginBottom: 24,
  },
  mainTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  notesList: {
    gap: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2563eb',
    letterSpacing: 0.5,
  },
  dateText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
    lineHeight: 24,
  },
  cardPreview: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#9ca3af',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#d1d5db',
    textAlign: 'center',
  },
  bottomPadding: {
    height: 100,
  },
});