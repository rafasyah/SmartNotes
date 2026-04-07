import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Animated,
    Modal,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

interface SideDrawerProps {
  visible: boolean;
  onClose: () => void;
}

interface UserData {
  name: string;
  email: string;
}

const USER_KEY = 'user_data';

export default function SideDrawer({ visible, onClose }: SideDrawerProps): React.ReactElement {
  const [slideAnim] = React.useState(new Animated.Value(-300));
  const [fadeAnim] = React.useState(new Animated.Value(0));
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    if (visible) {
      const loadUserData = async () => {
        try {
          const stored = await AsyncStorage.getItem(USER_KEY);
          if (isMounted && stored) {
            setUserData(JSON.parse(stored));
          }
        } catch (error) {
          console.error('Error loading user data:', error);
        }
      };
      
      loadUserData();
      
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -300,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
    
    return () => {
      isMounted = false;
    };
  }, [visible]);

  const loadUserData = async (): Promise<void> => {
    try {
      const stored = await AsyncStorage.getItem(USER_KEY);
      if (stored) {
        const user = JSON.parse(stored);
        setUserData(user);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleLogout = async (): Promise<void> => {
    await AsyncStorage.removeItem('user_data');
    await AsyncStorage.removeItem('is_logged_in');
    onClose();
    router.push('/(auth)/login');
  };

  const menuItems = [
    { icon: 'document-text', label: 'All Notes', color: '#2563eb', active: true },
    { icon: 'star-outline', label: 'Favorites', color: '#6b7280', active: false },
    { icon: 'archive-outline', label: 'Archive', color: '#6b7280', active: false },
    { icon: 'trash-outline', label: 'Trash', color: '#6b7280', active: false },
    { icon: 'settings-outline', label: 'Settings', color: '#6b7280', active: false },
  ];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
          <TouchableWithoutFeedback>
            <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>
              <SafeAreaView style={styles.container}>
                {/* Profile Section */}
                <View style={styles.profileSection}>
                  <View style={styles.avatar}>
                    <Ionicons name="person" size={40} color="#fff" />
                  </View>
                  <View style={styles.profileInfo}>
                    <View style={styles.nameRow}>
                      <Text style={styles.name} onPress={useRouter}>{userData?.name || 'User' }</Text>
                      <Ionicons name="checkmark-circle" size={16} color="#2563eb" />
                    </View>
                    <Text style={styles.email}>{userData?.email || 'user@example.com'}</Text>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>MEMBER</Text>
                    </View>
                  </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menuSection}>
                  {menuItems.map((item, index) => (
                    <TouchableOpacity 
                      key={index} 
                      style={[styles.menuItem, item.active && styles.activeMenuItem]}
                      onPress={() => {
                        onClose();
                        if (item.label === 'All Notes') {
                          router.push('/(tabs)/mynotes');
                        } else if (item.label === 'Favorites') {
                          router.push('/favourites');
                        } else if (item.label === 'Archive') {
                          router.push('/archive');
                        } else if (item.label === 'Trash') {
                          router.push('/trash');
                        } else if (item.label === 'Settings') {
                          router.push('/settings');
                        }
                      }}
                    >
                      <Ionicons 
                        name={item.icon as any} 
                        size={22} 
                        color={item.active ? '#2563eb' : item.color} 
                      />
                      <Text style={[
                        styles.menuLabel, 
                        item.active && styles.activeMenuLabel
                      ]}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Bottom Section */}
                <View style={styles.bottomSection}>
                  <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={22} color="#ef4444" />
                    <Text style={styles.logoutText}>Logout</Text>
                  </TouchableOpacity>
                  <Text style={styles.appName}>SmartNote</Text>
                </View>
              </SafeAreaView>
            </Animated.View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#f8fafc',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  container: {
    flex: 1,
  },
  profileSection: {
    padding: 24,
    paddingTop: 40,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#1f2937',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileInfo: {
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  email: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2563eb',
    letterSpacing: 0.5,
  },
  menuSection: {
    paddingTop: 16,
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    gap: 16,
  },
  activeMenuItem: {
    backgroundColor: '#eff6ff',
    borderRightWidth: 3,
    borderRightColor: '#2563eb',
  },
  menuLabel: {
    fontSize: 15,
    color: '#6b7280',
    fontWeight: '500',
  },
  activeMenuLabel: {
    color: '#2563eb',
    fontWeight: '600',
  },
  bottomSection: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    backgroundColor: '#fff',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  logoutText: {
    fontSize: 15,
    color: '#ef4444',
    fontWeight: '500',
  },
  appName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
    textAlign: 'center',
  },
});