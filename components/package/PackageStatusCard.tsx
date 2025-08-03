import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CreditCardIcon, ChevronUpIcon, ChevronDownIcon } from 'react-native-heroicons/outline';

interface PaymentItem {
  label: string;
  amount: string;
}

interface PaymentStatusCardProps {
  isExpanded?: boolean;
}

const PaymentStatusCard: React.FC<PaymentStatusCardProps> = ({
  isExpanded: initialExpanded = true
}) => {
  const [isExpanded, setIsExpanded] = useState(initialExpanded);

  const paymentData: PaymentItem[] = [
    { label: 'Delivery cost', amount: 'UGX 5600.30' },
    { label: 'Insurance', amount: 'UGX 400' },
  ];

  const total = 'UGX 6000.30';

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpanded}>
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <CreditCardIcon size={20} color="#4ade80" />
          </View>
          <Text style={styles.title}>Payment status</Text>
        </View>
        <View style={styles.chevronContainer}>
          {isExpanded ? (
            <ChevronUpIcon size={20} color="#666666" />
          ) : (
            <ChevronDownIcon size={20} color="#666666" />
          )}
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          <View style={styles.separator} />
          {paymentData.map((item, index) => (
            <View key={index} style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>{item.label}</Text>
              <Text style={styles.paymentAmount}>{item.amount}</Text>
            </View>
          ))}
          <View style={styles.totalSeparator} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalAmount}>{total}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 100, // Space for tab bar
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    marginRight: 12,
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  },
  chevronContainer: {
    marginLeft: 8,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#333333',
    marginBottom: 16,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  paymentLabel: {
    color: '#cccccc',
    fontSize: 16,
    fontWeight: '400',
  },
  paymentAmount: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  },
  totalSeparator: {
    height: 1,
    backgroundColor: '#333333',
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  totalAmount: {
    color: '#26b214ff',
    fontSize: 20,
    fontWeight: '700',
  },
});

export default PaymentStatusCard;