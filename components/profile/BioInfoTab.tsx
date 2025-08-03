// components/profile/BioInfoTab.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

interface BioInfoTabProps {
  userData: {
    location: string;
    website: string;
    joinDate: string;
  };
}

export const BioInfoTab: React.FC<BioInfoTabProps> = ({ userData }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>{userData.location}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Website</Text>
          <Text style={styles.value}>{userData.website}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Member since</Text>
          <Text style={styles.value}>{userData.joinDate}</Text>
        </View>
      </View>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#000',
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
});