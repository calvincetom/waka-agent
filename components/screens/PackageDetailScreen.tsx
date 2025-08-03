import React from 'react';
import { View, ScrollView, StyleSheet, StatusBar } from 'react-native';
import PackageDetailHeader from '@/components/package/PackageDetailHeader';
import ParcelDataCard from '@/components/package/ParcelDataCard';
import PackageTrackingTimeline from '../package/PackageTrackingTimeLine';
import PaymentStatusCard from '../package/PackageStatusCard';

interface PackageDetailScreenProps {
  trackingNumber?: string;
  onBack?: () => void;
  onShare?: () => void;
}

const PackageDetailScreen: React.FC<PackageDetailScreenProps> = ({
  trackingNumber = "N°A425HYJ8",
  onBack,
  onShare
}) => {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      console.log('Navigate back');
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare();
    } else {
      console.log('Share package details');
    }
  };

  const handleParcelDataPress = () => {
    // Navigate to parcel data details
    console.log('Navigate to parcel data');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffffff" />
      
      <PackageDetailHeader
        trackingNumber={`WAKA-${trackingNumber?.replace('N°', '')}`}
        onBack={handleBack}
        onShare={handleShare}
      />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ParcelDataCard onPress={handleParcelDataPress} />
        
        <PackageTrackingTimeline title="Package" />
        
        <PaymentStatusCard isExpanded={true} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9e5e5ff',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fcf9f9ff',
  },
  scrollContent: {
    paddingBottom: 20,
  },
});

export default PackageDetailScreen;