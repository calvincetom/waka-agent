// components/profile/PrivacyPolicyTab.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export const PrivacyPolicyTab: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Privacy Policy</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Collection</Text>
        <Text style={styles.content}>
          We collect information you provide directly to us, such as when you create an account, 
          update your profile, or contact us for support.
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Information Usage</Text>
        <Text style={styles.content}>
          We use the information we collect to provide, maintain, and improve our services, 
          process transactions, and communicate with you.
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Security</Text>
        <Text style={styles.content}>
          We implement appropriate security measures to protect your personal information 
          against unauthorized access, alteration, disclosure, or destruction.
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.content}>
          If you have any questions about this Privacy Policy, please contact us at 
          privacy@pickupwaka.com
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000',
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});