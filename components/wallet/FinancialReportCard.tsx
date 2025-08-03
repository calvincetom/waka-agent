import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';

interface FinancialReportCardProps {
  onLearnMore?: () => void;
}

const FinancialReportCard: React.FC<FinancialReportCardProps> = ({ onLearnMore = () => {} }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.textContent}>
          <Text style={styles.title}>Explore your financial report</Text>
          <Text style={styles.subtitle}>and see the highlights!</Text>
          <TouchableOpacity style={styles.learnMoreButton} onPress={onLearnMore}>
            <Text style={styles.learnMoreText}>Learn More</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.illustrationContainer}>
          <Text style={styles.illustration}>💰</Text>
          <Text style={styles.illustration}>💵</Text>
          <Text style={styles.illustration}>🪙</Text>
        </View>
      </View>
    </View>
  );
};

export default FinancialReportCard;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 20,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    backgroundColor: '#0e0d0fff',
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  textContent: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 15,
  },
  learnMoreButton: {
    alignSelf: 'flex-start',
  },
  learnMoreText: {
    fontSize: 16,
    color: '#b4be04ff',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  illustrationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  illustration: {
    fontSize: 32,
    marginLeft: 5,
  },
});