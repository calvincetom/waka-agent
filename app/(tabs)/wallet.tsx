import { StyleSheet, ScrollView, View } from 'react-native';
import React from 'react';
import WalletHeader from '@/components/wallet/WalletHeader';
import BalanceCard from '@/components/wallet/BalanceCard';
import ActionButtons from '@/components/wallet/ActionButtons';
import FinancialReportCard from '@/components/wallet/FinancialReportCard';
import TransactionList, { dummyTransactions } from '@/components/wallet/TransactionList';

const Wallet = () => {
  const handleWithdraw = () => {
    console.log('Withdraw pressed');
  };

  const handleTransfer = () => {
    console.log('Transfer pressed');
  };

  const handleTopUp = () => {
    console.log('Top Up pressed');
  };

  const handleDebt = () => {
    console.log('Debt pressed');
  };

  const handleLearnMore = () => {
    console.log('Learn More pressed');
  };

  const handleViewAll = () => {
    console.log('View All transactions pressed');
  };

  return (
    <View style={styles.container} >
      <WalletHeader
        userName="Patrick"
        date="31 August 2024"
      />
      {/* balance card */}
      <BalanceCard balance={12650000} />
      {/* Actions Buttons */}
      <ActionButtons
        onWithdraw={handleWithdraw}
        onTransfer={handleTransfer}
        onTopUp={handleTopUp}
        onDebt={handleDebt}
      />
      {/* Financial report */}
      <FinancialReportCard onLearnMore={handleLearnMore} />
      {/* transaction list */}
      <TransactionList
        transactions={dummyTransactions}
        onViewAll={handleViewAll}
      />
    </View>
  );
};

export default Wallet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcfbfaff',
  },
});