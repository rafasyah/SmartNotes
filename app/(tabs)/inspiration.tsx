import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomNav from '../../components/BottomNav';
import SideDrawer from '../../components/SideDrawer';
import { Quote } from '../../src/types';

const STORAGE_KEY = 'draft_catatan';

export default function InspirationScreen(): React.ReactElement {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [drawerVisible, setDrawerVisible] = useState<boolean>(false);

  const fetchQuote = async (): Promise<Quote | null> => {
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      const data: Quote = await response.json();
      return data;
    } catch (error) {
      Alert.alert('Error', 'Gagal mengambil quote. Coba lagi nanti.');
      return null;
    }
  };

  const loadQuotes = async (): Promise<void> => {
    setLoading(true);
    
    const fetchedQuotes: Quote[] = [];
    for (let i = 0; i < 5; i++) {
      const q = await fetchQuote();
      if (q) fetchedQuotes.push(q);
    }
    setQuotes(fetchedQuotes);
    
    setLoading(false);
  };

  const saveToNotes = async (quote: Quote): Promise<void> => {
    try {
      const existingNote = await AsyncStorage.getItem(STORAGE_KEY);
      const timestamp = new Date().toLocaleString('id-ID');
      const quoteEntry = `[${timestamp}] ${quote.author}:\n"${quote.quote}"\n\n`;
      const newNote = quoteEntry + (existingNote || '');
      
      await AsyncStorage.setItem(STORAGE_KEY, newNote);
      Alert.alert('Sukses', 'Quote telah disimpan ke Catatanku!');
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan quote.');
    }
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const renderFeaturedCard = () => {
    if (!quotes[0]) return null;
    const quote = quotes[0];
    
    return (
      <View style={styles.featuredCard}>
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredBadgeText}>FEATURED QUOTE</Text>
        </View>
        <Text style={styles.featuredQuote}>"{quote.quote}"</Text>
        <Text style={styles.featuredAuthor}>— {quote.author}</Text>
      </View>
    );
  };

  const renderQuoteCard = (quote: Quote, index: number) => (
    <View key={`${quote.id}-${index}`} style={styles.quoteCard}>
      <View style={styles.quoteContent}>
        <Text style={styles.quoteText}>"{quote.quote}"</Text>
        <Text style={styles.quoteAuthor}>{quote.author.toUpperCase()}</Text>
      </View>
      <TouchableOpacity 
        style={styles.saveButton}
        onPress={() => saveToNotes(quote)}
      >
        <Ionicons name="bookmark-outline" size={20} color="#2563eb" />
      </TouchableOpacity>
    </View>
  );

  const renderBlueQuoteCard = (quote: Quote, index: number) => (
    <View key={`blue-${quote.id}-${index}`} style={styles.quoteCardBlue}>
      <View style={styles.quoteContent}>
        <Text style={styles.quoteTextWhite}>"{quote.quote}"</Text>
        <Text style={styles.quoteAuthorWhite}>{quote.author.toUpperCase()}</Text>
      </View>
      <TouchableOpacity 
        style={styles.saveButton}
        onPress={() => saveToNotes(quote)}
      >
        <Ionicons name="bookmark-outline" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  const renderArticleCard = (quote: Quote, index: number) => {
    const title = quote.quote.split(' ').slice(0, 4).join(' ') + '...';
    const preview = quote.quote.split(' ').slice(4, 10).join(' ') + '...';
    
    return (
      <View key={`article-${quote.id}-${index}`} style={styles.articleCard}>
        <View style={styles.articleContent}>
          <Text style={styles.articleTitle}>{title}</Text>
          <Text style={styles.articlePreview}>{preview}</Text>
          <View style={styles.articleFooter}>
            <View style={styles.authorAvatar}>
              <Ionicons name="person" size={12} color="#fff" />
            </View>
            <Text style={styles.articleAuthor}>{quote.author}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.articleSaveButton}
          onPress={() => saveToNotes(quote)}
        >
          <Ionicons name="bookmark-outline" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </View>
    );
  };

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
        <Text style={styles.headerTitle}>Inspirasi Hari Ini</Text>
        <View style={styles.avatar}>
          <Ionicons name="person" size={20} color="#fff" />
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <ActivityIndicator size="large" color="#2563eb" style={styles.loader} />
        ) : (
          <>
            {quotes[0] && renderFeaturedCard()}
            {quotes[1] && renderArticleCard(quotes[1], 1)}
            {quotes[2] && renderBlueQuoteCard(quotes[2], 2)}
            {quotes[3] && renderArticleCard(quotes[3], 3)}
            {quotes[4] && renderQuoteCard(quotes[4], 4)}
            
            <TouchableOpacity style={styles.refreshButton} onPress={loadQuotes}>
              <Text style={styles.refreshText}>🔄 Muat Inspirasi Baru</Text>
            </TouchableOpacity>
          </>
        )}
        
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
    color: '#2563eb',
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
  loader: {
    marginTop: 100,
  },
  featuredCard: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
  },
  featuredBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  featuredBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  featuredQuote: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    lineHeight: 32,
    marginBottom: 16,
  },
  featuredAuthor: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  articleCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  articleContent: {
    flex: 1,
    marginRight: 12,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 6,
    lineHeight: 22,
  },
  articlePreview: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
    marginBottom: 12,
  },
  articleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  articleAuthor: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  articleSaveButton: {
    padding: 4,
  },
  quoteCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderLeftWidth: 3,
    borderLeftColor: '#2563eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  quoteCardBlue: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  quoteContent: {
    flex: 1,
    marginRight: 12,
  },
  quoteText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
    lineHeight: 24,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  quoteTextWhite: {
    fontSize: 15,
    fontWeight: '500',
    color: '#fff',
    lineHeight: 24,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  quoteAuthor: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563eb',
    letterSpacing: 0.5,
  },
  quoteAuthorWhite: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 0.5,
  },
  saveButton: {
    padding: 4,
  },
  refreshButton: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  refreshText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 100,
  },
});