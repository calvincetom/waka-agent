import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

interface BalanceCardProps {
  balance: number;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ balance }) => {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  const formatCurrency = (amount: number) => {
    return `UGX ${amount.toLocaleString()}`;
  };

  const toggleBalanceVisibility = () => {
    setIsBalanceVisible(!isBalanceVisible);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Total Balance</Text>
      <View style={styles.balanceRow}>
        <Text style={styles.balance}>
          {isBalanceVisible ? formatCurrency(balance) : 'UGX ****'}
        </Text>
        <TouchableOpacity onPress={toggleBalanceVisibility} style={styles.eyeButton}>
          <Text style={styles.eyeIcon}>{isBalanceVisible ? '👁️' : '👁️‍🗨️'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BalanceCard;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 16,
    color: '#cd550fff',
    marginBottom: 8,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balance: {
    fontSize: 36,
    fontWeight: '700',
    color: '#333',
    marginRight: 10,
  },
  eyeButton: {
    padding: 5,
  },
  eyeIcon: {
    fontSize: 20,
    opacity: 0.6,
  },
});