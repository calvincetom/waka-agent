import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CubeIcon, ChevronRightIcon } from 'react-native-heroicons/outline';

interface ParcelDataCardProps {
  onPress: () => void;
}

const ParcelDataCard: React.FC<ParcelDataCardProps> = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <CubeIcon size={24} color="#4ade80" />
        </View>
        <Text style={styles.title}>Parcel data</Text>
        <View style={styles.chevronContainer}>
          <ChevronRightIcon size={20} color="#666666" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 16,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  iconContainer: {
    marginRight: 12,
  },
  title: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  },
  chevronContainer: {
    marginLeft: 8,
  },
});

export default ParcelDataCard;