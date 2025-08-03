import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRightIcon } from 'react-native-heroicons/solid';

const { width, height } = Dimensions.get('window');

// Update the onboardingData array with type assertions
const onboardingData = [
  {
    id: 1,
    title: 'Plan Better, Live Smarter',
    subtitle: 'Stay organized, boost your productivity, and achieve your goals with ease.',
    illustration: '📅',
    gradientColors: ['#ffffffff', '#ffffffff', '#ffffffff'] as [string, string, string],
  },
  {
    id: 2,
    title: 'Smart Task Management',
    subtitle: 'Create, prioritize, and complete your daily tasks with a simple tap',
    illustration: '✅',
    gradientColors: ['#ffffffff', '#ffffffff', '#fdfdfdff'] as [string, string, string],
  },
  {
    id: 3,
    title: 'Ready to Take Control',
    subtitle: 'Join thousands who plan smarter every day and make time for what truly matters.',
    illustration: '🚀',
    gradientColors: ['#ffffffff', '#ffffffff', '#ffffffff'] as [string, string, string],
  },
];

export default function OnboardingScreens() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const router = useRouter();

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
    } else {
      // Navigate to login/auth screen
      router.push('/(auth)/auth');
    }
  };

  const handleSkip = () => {
    // Skip to auth screen
    router.push('/(auth)/auth');
  };

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentIndex(index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={onboardingData[currentIndex].gradientColors}
        style={styles.gradient}
      >
        {/* Skip Button */}
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip} >
          <View className='flex flex-row rounded-full bg-black p-3 items-center space-x-2'>
            <Text className='text-white '>Skip</Text> 
            <ArrowRightIcon color={"white"}/> 
          </View>
        </TouchableOpacity>

        {/* Scrollable Content */}
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          style={styles.scrollView}
        >
          {onboardingData.map((item, index) => (
            <View key={item.id} style={styles.slide}>
              {/* Illustration */}
              <View style={styles.illustrationContainer}>
                <Text style={styles.illustration}>{item.illustration}</Text>
              </View>

              {/* Content */}
              <View style={styles.contentContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Bottom Section */}
        <View style={styles.bottomContainer}>
          {/* Page Indicators */}
          <View style={styles.indicatorContainer}>
            {onboardingData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === currentIndex ? styles.activeIndicator : styles.inactiveIndicator,
                ]}
              />
            ))}
          </View>

          {/* Next Button */}
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>
              {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  
  scrollView: {
    flex: 1,
  },
  slide: {
    width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  illustrationContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  illustration: {
    fontSize: 80,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  bottomContainer: {
    paddingBottom: 40,
    paddingHorizontal: 40,
    alignItems: 'center',
  },
  indicatorContainer: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: '#1a1a1a',
    width: 24,
  },
  inactiveIndicator: {
    backgroundColor: '#ccc',
  },
  nextButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 40,
    minWidth: 200,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  homeIndicator: {
    width: 134,
    height: 5,
    backgroundColor: '#1a1a1a',
    borderRadius: 3,
    marginTop: 20,
  },
});