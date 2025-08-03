import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import PackageDetailScreen from '@/components/screens/PackageDetailScreen';

const PackageDetail = () => {
  const { trackingNumber } = useLocalSearchParams<{ trackingNumber: string }>();
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleShare = () => {
    // Implement share functionality here
    console.log('Share package details for:', trackingNumber);
  };

  return (
    <PackageDetailScreen 
      trackingNumber={trackingNumber || 'N°A425HYJ8'}
      onBack={handleBack}
      onShare={handleShare}
    />
  );
};

export default PackageDetail;