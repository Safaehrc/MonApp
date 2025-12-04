import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeStack from './screens/HomeStack';
import SettingsScreen from './screens/SettingsScreen';
import AppBar from './screens/AppBar';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <NavigationContainer>
          <AppBar />

          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarActiveTintColor: '#007AFF',
              tabBarInactiveTintColor: '#999',
              tabBarStyle: {
                backgroundColor: '#fff',
                borderTopColor: '#e0e0e0',
                borderTopWidth: 1,
                paddingBottom: 4,
                elevation: 8,
              },
              tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: '500',
                marginBottom: 4,
              },
              tabBarIcon: ({ color, size }) => {
                if (route.name === 'Maison') {
                  return <Ionicons name="home" size={size} color={color} />;
                } else if (route.name === 'Paramètres') {
                  return <Ionicons name="settings" size={size} color={color} />;
                }
                return null;
              },
            })}
          >
            <Tab.Screen
              name="Maison"
              component={HomeStack}
              options={{
                tabBarLabel: 'Accueil',
              }}
            />
            <Tab.Screen
              name="Paramètres"
              component={SettingsScreen}
              options={{
                tabBarLabel: 'Paramètres',
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}