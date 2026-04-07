import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout(): React.ReactElement {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
      }}
    >
      <Tabs.Screen name="mynotes" />
      <Tabs.Screen name="inspiration" />
      <Tabs.Screen 
        name="write" 
        options={{
          // This screen is accessed via + button, not tab bar
        }}
      />
    </Tabs>
  );
}