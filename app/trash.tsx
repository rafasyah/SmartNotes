import SideDrawer from '@/components/SideDrawer';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';


export default function TrashScreen(): React.ReactElement {
  const [drawerVisible, setDrawerVisible] = React.useState<boolean>(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => setDrawerVisible(true)}
        >
          <Ionicons name="menu" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>The Digital Atelier</Text>
        <View style={styles.avatar}>
          <Ionicons name="person" size={20} color="#2563eb" />
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Empty State */}
        <View style={styles.emptyContainer}>
          <View style={styles.trashIconContainer}>
            <Ionicons name="trash" size={40} color="#9ca3af" />
          </View>
          
          <Text style={styles.emptyTitle}>Sampah Kosong</Text>
          <Text style={styles.emptySubtitle}>
            Catatan yang dihapus akan tetap berada di sini selama <Text style={styles.highlight}>30 hari</Text> sebelum dihapus permanen.
          </Text>
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.push('/(tabs)/mynotes')}
          >
            <Text style={styles.backButtonText}>Kembali ke Catatan</Text>
          </TouchableOpacity>
        </View>

        {/* Info Sections */}
        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={20} color="#9ca3af" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>AUTOMASI</Text>
              <Text style={styles.infoDesc}>Penghapusan otomatis setelah 30 hari.</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="shield-outline" size={20} color="#9ca3af" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>PRIVASI</Text>
              <Text style={styles.infoDesc}>Tidak ada yang mengakses sampah Anda.</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="refresh-outline" size={20} color="#9ca3af" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>PEMULIHAN</Text>
              <Text style={styles.infoDesc}>Anda dapat mengembalikan catatan kapan saja.</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      
      <SideDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2937',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#1f2937',
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  trashIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  highlight: {
    color: '#2563eb',
    fontWeight: '600',
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  backButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
  infoSection: {
    gap: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  infoTextContainer: {
    flex: 1,
    gap: 4,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6b7280',
    letterSpacing: 1,
  },
  infoDesc: {
    fontSize: 13,
    color: '#9ca3af',
    lineHeight: 18,
  },
  bottomPadding: {
    height: 100,
  },
});