import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronLeftIcon, ShareIcon } from 'react-native-heroicons/outline';

interface PackageDetailHeaderProps {
  trackingNumber: string;
  onBack: () => void;
  onShare: () => void;
}

const PackageDetailHeader: React.FC<PackageDetailHeaderProps> = ({
  trackingNumber,
  onBack,
  onShare
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <ChevronLeftIcon size={24} color="#0c0c0cff" />
      </TouchableOpacity>
      
      <Text style={styles.trackingNumber}>{trackingNumber}</Text>
      
      <TouchableOpacity onPress={onShare} style={styles.shareButton}>
        <ShareIcon size={24} color="#0b0b0bff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffffff',
  },
  backButton: {
    padding: 8,
  },
  trackingNumber: {
    color: '#836927ff',
    fontSize: 18,
    fontWeight: '600',
  },
  shareButton: {
    padding: 8,
  },
});

export default PackageDetailHeader;