import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import SideDrawer from '@/components/SideDrawer';


export default function ArchiveScreen(): React.ReactElement {
  const [drawerVisible, setDrawerVisible] = React.useState<boolean>(false);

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
        <Text style={styles.headerTitle}>The Digital Atelier</Text>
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
          <Text style={styles.sectionLabel}>WORKSPACE</Text>
          <Text style={styles.mainTitle}>Archive.</Text>
          <View style={styles.titleUnderline} />
        </View>

        {/* Empty Archive */}
        <View style={styles.emptyCard}>
          <View style={styles.archiveIconContainer}>
            <Ionicons name="archive" size={32} color="#2563eb" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>0</Text>
            </View>
          </View>
          
          <Text style={styles.emptyTitle}>Arsip Kosong</Text>
          <Text style={styles.emptyDescription}>
            Pindahkan catatan yang jarang digunakan ke sini untuk menjaga ruang kerja Anda tetap rapi dan terfokus.
          </Text>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Mulai Mengarsipkan</Text>
          </TouchableOpacity>
        </View>

        {/* Info Cards */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Ionicons name="shield-checkmark" size={20} color="#2563eb" />
            </View>
            <Text style={styles.infoTitle}>Minimalist Focus</Text>
            <Text style={styles.infoText}>
              Menyembunyikan ketidakberesan visual membantu Anda berkonsentrasi pada apa yang penting saat ini.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Ionicons name="refresh-circle" size={20} color="#2563eb" />
            </View>
            <Text style={styles.infoTitle}>Keamanan Data</Text>
            <Text style={styles.infoText}>
              Catatan yang diarsipkan tidak akan pernah dihapus secara otomatis. Mereka aman bersama kami.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Ionicons name="search" size={20} color="#2563eb" />
            </View>
            <Text style={styles.infoTitle}>Pencarian Global</Text>
            <Text style={styles.infoText}>
              Gunakan fitur cari untuk menemukan catatan dalam arsip secara instan kapan pun Anda membutuhkannya.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2024 The Digital Atelier. All rights reserved.</Text>
          <View style={styles.footerLinks}>
            <Text style={styles.footerLink}>PRIVACY</Text>
            <Text style={styles.footerLink}>TERMS</Text>
            <Text style={styles.footerLink}>SUPPORT</Text>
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
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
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
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563eb',
    letterSpacing: 1,
    marginBottom: 8,
  },
  mainTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  titleUnderline: {
    width: 40,
    height: 3,
    backgroundColor: '#2563eb',
    marginTop: 8,
    borderRadius: 2,
  },
  emptyCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  archiveIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  infoSection: {
    gap: 16,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
  },
  footer: {
    marginTop: 32,
    paddingVertical: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#9ca3af',
    marginBottom: 8,
  },
  footerLinks: {
    flexDirection: 'row',
    gap: 16,
  },
  footerLink: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: '500',
  },
  bottomPadding: {
    height: 100,
  },
});