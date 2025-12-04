import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState(true);
  const [newsletter, setNewsletter] = useState(false);

  const handleLogout = () => {
    Alert.alert('Déconnexion', 'Êtes-vous sûr de vouloir vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnexion', onPress: () => Alert.alert('Succès', 'Vous êtes déconnecté'), style: 'destructive' },
    ]);
  };

  const SettingItem = ({ icon, title, subtitle, rightComponent, onPress }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: '#E8F4F8' }]}>
        <Ionicons name={icon} size={20} color="#007AFF" />
      </View>
      <View style={styles.settingInfo}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      {rightComponent}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.profileAvatar}>
          <Ionicons name="person" size={40} color="#fff" />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Jean Dupont</Text>
          <Text style={styles.profileEmail}>jean.dupont@example.com</Text>
        </View>
        <TouchableOpacity style={styles.editBtn}>
          <Ionicons name="pencil" size={20} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionHeader}>Notifications et Préférences</Text>
      <View style={styles.settingsSection}>
        <SettingItem
          icon="notifications"
          title="Notifications"
          subtitle="Recevez les alertes et mises à jour"
          rightComponent={
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#ddd', true: '#81C784' }}
              thumbColor={notifications ? '#4CAF50' : '#f4f3f4'}
            />
          }
        />
        <SettingItem
          icon="mail"
          title="Infolettre"
          subtitle="Nos dernières offres et actualités"
          rightComponent={
            <Switch
              value={newsletter}
              onValueChange={setNewsletter}
              trackColor={{ false: '#ddd', true: '#81C784' }}
              thumbColor={newsletter ? '#4CAF50' : '#f4f3f4'}
            />
          }
        />
        <SettingItem
          icon="location"
          title="Localisation"
          subtitle="Autoriser l'accès à votre position"
          rightComponent={
            <Switch
              value={location}
              onValueChange={setLocation}
              trackColor={{ false: '#ddd', true: '#81C784' }}
              thumbColor={location ? '#4CAF50' : '#f4f3f4'}
            />
          }
        />
      </View>

      <Text style={styles.sectionHeader}>Affichage</Text>
      <View style={styles.settingsSection}>
        <SettingItem
          icon="moon"
          title="Mode sombre"
          subtitle="Adapter l'affichage à la nuit"
          rightComponent={
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#ddd', true: '#FF9800' }}
              thumbColor={darkMode ? '#FF6B6B' : '#f4f3f4'}
            />
          }
        />
      </View>

      <Text style={styles.sectionHeader}>Compte</Text>
      <View style={styles.settingsSection}>
        <SettingItem
          icon="lock"
          title="Modifier le mot de passe"
          subtitle="Sécurisez votre compte"
          rightComponent={<Ionicons name="chevron-forward" size={20} color="#999" />}
          onPress={() => Alert.alert('Modifier le mot de passe', 'Fonctionnalité disponible prochainement')}
        />
        <SettingItem
          icon="download"
          title="Télécharger mes données"
          subtitle="Exportez vos données personnelles"
          rightComponent={<Ionicons name="chevron-forward" size={20} color="#999" />}
          onPress={() => Alert.alert('Téléchargement', 'Vos données seront téléchargées')}
        />
        <SettingItem
          icon="help-circle"
          title="Aide et Support"
          subtitle="Contactez notre équipe"
          rightComponent={<Ionicons name="chevron-forward" size={20} color="#999" />}
          onPress={() => Alert.alert('Support', 'Email: support@monapp.com')}
        />
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out" size={20} color="#fff" />
        <Text style={styles.logoutBtnText}>Déconnexion</Text>
      </TouchableOpacity>

      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  profileHeader: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    elevation: 2,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  profileEmail: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  editBtn: {
    padding: 8,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 8,
    textTransform: 'uppercase',
  },
  settingsSection: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    marginBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: '#FF6B6B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 16,
    elevation: 2,
  },
  logoutBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  versionText: {
    fontSize: 12,
    color: '#999',
  },
});