import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import SideDrawer from '@/components/SideDrawer';


export default function SettingsScreen(): React.ReactElement {
  const [drawerVisible, setDrawerVisible] = useState<boolean>(false);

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
          <Text style={styles.sectionLabel}>PERSONALIZE WORKSPACE</Text>
          <Text style={styles.mainTitle}>Settings</Text>
          <Text style={styles.subtitle}>
            Refine your creative environment. Manage your identity, visual preferences, and localized experience within the digital atelier.
          </Text>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIcon}>
              <Ionicons name="person-circle" size={20} color="#2563eb" />
            </View>
            <View>
              <Text style={styles.sectionTitle}>Akun</Text>
              <Text style={styles.sectionSubtitle}>Manage your profile and subscription status.</Text>
            </View>
          </View>
          
          <View style={styles.menuCard}>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => router.push('../profile')}
            >
              <Text style={styles.menuText}>Informasi Profil</Text>
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuText}>Keamanan</Text>
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Display Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIcon}>
              <Ionicons name="color-palette" size={20} color="#2563eb" />
            </View>
            <View>
              <Text style={styles.sectionTitle}>Tampilan</Text>
              <Text style={styles.sectionSubtitle}>Customize themes and typography.</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.galleryButton}>
            <Text style={styles.galleryButtonText}>Buka Galeri Tema →</Text>
          </TouchableOpacity>

          {/* Theme Preview */}
          <View style={styles.themePreview}>
            <View style={styles.themeCard}>
              <View style={styles.themeGradient} />
              <View style={styles.themeOverlay}>
                <View style={styles.themeDot} />
              </View>
            </View>
          </View>
        </View>

        {/* Language Section */}
        <View style={styles.section}>
          <View style={styles.languageCard}>
            <View style={styles.languageLeft}>
              <View style={styles.globeIcon}>
                <Ionicons name="globe" size={20} color="#2563eb" />
              </View>
              <View>
                <Text style={styles.languageLabel}>Bahasa</Text>
                <Text style={styles.languageValue}>Indonesia (ID)</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Text style={styles.changeText}>Ubah</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About Section */}
        <TouchableOpacity style={styles.aboutCard}>
          <View style={styles.aboutLeft}>
            <Ionicons name="information-circle" size={20} color="#6b7280" />
            <View style={styles.aboutTextContainer}>
              <Text style={styles.aboutTitle}>Tentang Aplikasi</Text>
              <Text style={styles.aboutVersion}>v2.4.0 • Enterprise Edition</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>SmartNote</Text>
          <Text style={styles.footerText}>DESIGNED FOR DIGITAL CRAFTSMEN</Text>
          <View style={styles.footerLinks}>
            <Text style={styles.footerLink}>Privacy</Text>
            <Text style={styles.footerLink}>Terms</Text>
            <Text style={styles.footerLink}>Support</Text>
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
    marginBottom: 28,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2563eb',
    letterSpacing: 1,
    marginBottom: 8,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  menuText: {
    fontSize: 15,
    color: '#1f2937',
    fontWeight: '500',
  },
  galleryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  galleryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  themePreview: {
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1f2937',
  },
  themeCard: {
    flex: 1,
    position: 'relative',
  },
  themeGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0f172a',
  },
  themeOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeDot: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(37, 99, 235, 0.3)',
    borderWidth: 2,
    borderColor: '#2563eb',
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  languageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  globeIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  languageValue: {
    fontSize: 12,
    color: '#9ca3af',
  },
  changeText: {
    fontSize: 14,
    color: '#2563eb',
    fontWeight: '600',
  },
  aboutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#e5e7eb',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  aboutLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  aboutTextContainer: {
    gap: 2,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  aboutVersion: {
    fontSize: 12,
    color: '#9ca3af',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerBrand: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#9ca3af',
    marginBottom: 4,
  },
  footerText: {
    fontSize: 10,
    color: '#d1d5db',
    letterSpacing: 1,
    marginBottom: 12,
  },
  footerLinks: {
    flexDirection: 'row',
    gap: 16,
  },
  footerLink: {
    fontSize: 11,
    color: '#9ca3af',
  },
  bottomPadding: {
    height: 100,
  },
});