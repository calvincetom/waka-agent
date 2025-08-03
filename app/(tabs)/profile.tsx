import { View, StyleSheet, SafeAreaView, Alert } from 'react-native';
import React, { useState } from 'react';
import { BioInfoTab } from '@/components/profile/BioInfoTab';
import { PrivacyPolicyTab } from '@/components/profile/PrivacyPolicyTab';
import { SettingsTab } from '@/components/profile/SettingsTab';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { TabBar } from '@/components/profile/TabBar';
import { AvatarEditModal } from '@/components/profile/AvatarEditModal';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('bio');
  const [avatarModalVisible, setAvatarModalVisible] = useState(false);
  const [userProfile, setUserProfile] = useState({
    avatar: 'https://i.pravatar.cc/200?img=12',
    name: 'Patrick',
    email: 'patrick@pickupwaka.com',
    location: 'San Francisco, CA',
    website: 'coffeestories.com',
    joinDate: 'January 2023',
  });
  
  const [settings, setSettings] = useState({
    pushNotifications: true,
    faceId: true,
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleEditAvatar = () => {
    setAvatarModalVisible(true);
  };

  const handleAvatarChange = (uri: string) => {
    setUserProfile(prev => ({ ...prev, avatar: uri }));
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Edit profile functionality would be implemented here');
  };

  const handleSettingChange = (setting: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [setting]: value }));
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => {
          // Implement logout logic
          console.log('User logged out');
        }},
      ]
    );
  };

  const handleNavigate = (screen: string) => {
    Alert.alert('Navigation', `Navigate to ${screen} screen`);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'bio':
        return <BioInfoTab userData={userProfile} />;
      case 'settings':
        return (
          <SettingsTab
            settings={settings}
            onSettingChange={handleSettingChange}
            onLogout={handleLogout}
            onNavigate={handleNavigate}
          />
        );
      case 'privacy':
        return <PrivacyPolicyTab />;
      default:
        return <BioInfoTab userData={userProfile} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <ProfileHeader
          avatar={userProfile.avatar}
          name={userProfile.name}
          email={userProfile.email}
          onEditAvatar={handleEditAvatar}
          onEditProfile={handleEditProfile}
        />
        
        <View style={styles.tabContainer}>
          <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
        </View>
        
        <View style={styles.tabContent}>
          {renderTabContent()}
        </View>
      </View>
      
      <AvatarEditModal
        visible={avatarModalVisible}
        currentAvatar={userProfile.avatar}
        onClose={() => setAvatarModalVisible(false)}
        onAvatarChange={handleAvatarChange}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
  tabContainer: {
    paddingVertical: 16,
  },
  tabContent: {
    flex: 1,
  },
});

export default Profile;