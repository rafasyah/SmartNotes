import { Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BottomNav(): React.ReactElement {
  const pathname = usePathname();
  
  const isNotes = pathname.includes('mynotes');
  const isDiscover = pathname.includes('inspiration');
  const isWrite = pathname.includes('write');

  const navigateToNotes = () => {
    router.push('/(tabs)/mynotes');
  };

  const navigateToDiscover = () => {
    router.push('/(tabs)/inspiration');
  };

  const handleAdd = () => {
    router.push('/write');
  };

  return (
    <View style={styles.container}>
      <View style={styles.navBackground}>
        {/* Notes Tab */}
        <TouchableOpacity 
          style={styles.tabButton} 
          onPress={navigateToNotes}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Ionicons 
              name={isNotes ? "document-text" : "document-text-outline"} 
              size={24} 
              color={isNotes ? "#2563eb" : "#9ca3af"} 
            />
            {isNotes && <View style={styles.activeIndicator} />}
          </View>
          <Text style={[styles.tabLabel, isNotes && styles.activeLabel]}>
            Notes
          </Text>
        </TouchableOpacity>

        {/* Center Add Button */}
        <View style={styles.centerContainer}>
          <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
            <Ionicons name="add" size={32} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Discover Tab */}
        <TouchableOpacity 
          style={styles.tabButton} 
          onPress={navigateToDiscover}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Ionicons 
              name={isDiscover ? "compass" : "compass-outline"} 
              size={24} 
              color={isDiscover ? "#2563eb" : "#9ca3af"} 
            />
            {isDiscover && <View style={styles.activeIndicator} />}
          </View>
          <Text style={[styles.tabLabel, isDiscover && styles.activeLabel]}>
            Discover
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  navBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    marginBottom: 4,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2563eb',
  },
  tabLabel: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  activeLabel: {
    color: '#2563eb',
    fontWeight: '600',
  },
  centerContainer: {
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
});