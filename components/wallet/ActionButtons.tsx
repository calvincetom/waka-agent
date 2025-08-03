import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import {
  ArrowUpIcon,
  CreditCardIcon,
  CurrencyDollarIcon,
} from 'react-native-heroicons/solid';
import { PaperAirplaneIcon } from 'react-native-heroicons/outline';

interface ActionButtonProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.actionButton} onPress={onPress}>
    <View style={styles.iconContainer}>
      {icon}
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

interface ActionButtonsProps {
  onWithdraw?: () => void;
  onTransfer?: () => void;
  onTopUp?: () => void;
  onDebt?: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onWithdraw = () => {},
  onTransfer = () => {},
  onTopUp = () => {},
  onDebt = () => {},
}) => {
  return (
    <View style={styles.container}>
      <ActionButton
        icon={<ArrowUpIcon size={24} color="white" />}
        label="Withdraw"
        onPress={onWithdraw}
      />
      <ActionButton
        icon={<PaperAirplaneIcon size={24} color="white" />}
        label="Transfer"
        onPress={onTransfer}
      />
      <ActionButton
        icon={<CreditCardIcon size={24} color="white" />}
        label="Top Up"
        onPress={onTopUp}
      />
      <ActionButton
        icon={<CurrencyDollarIcon size={24} color="white" />}
        label="Debt"
        onPress={onDebt}
      />
    </View>
  );
};

export default ActionButtons;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#000000ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
});