import { StyleSheet, Text, View, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import React from 'react';

export interface Transaction {
    id: string;
    type: 'commission' | 'withdrawal' | 'payment';
    title: string;
    description: string;
    amount: number;
    date: string;
    status: 'success' | 'failed' | 'pending';
}

interface TransactionItemProps {
    transaction: Transaction;
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
    const getIcon = () => {
        switch (transaction.type) {
            case 'commission':
                return '🛒';
            case 'withdrawal':
                return '💸';
            case 'payment':
                return '🍔';
            default:
                return '💳';
        }
    };

    const getStatusColor = () => {
        switch (transaction.status) {
            case 'success':
                return '#b8ab1eff';
            case 'failed':
                return '#f70505ff';
            case 'pending':
                return '#daf50bff';
            default:
                return '#d6d6d6ff';
        }
    };

    const formatAmount = (amount: number) => {
        const prefix = amount >= 0 ? '+' : '';
        return `${prefix}UGX ${Math.abs(amount).toLocaleString()}`;
    };

    return (
        <View style={styles.transactionItem}>
            <View style={styles.iconContainer}>
                <Text style={styles.transactionIcon}>{getIcon()}</Text>
            </View>
            <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>{transaction.title}</Text>
                <Text style={styles.transactionDescription}>{transaction.description}</Text>
            </View>
            <View style={styles.transactionRight}>
                <Text style={[styles.transactionAmount, { color: transaction.amount >= 0 ? '#1e2926ff' : '#333' }]}>
                    {formatAmount(transaction.amount)}
                </Text>
                <Text style={[styles.transactionStatus, { color: getStatusColor() }]}>
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </Text>
            </View>
        </View>
    );
};

interface TransactionListProps {
    transactions: Transaction[];
    onViewAll?: () => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onViewAll = () => { } }) => {
    const renderTransaction = ({ item }: { item: Transaction }) => (
        <TransactionItem transaction={item} />
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.sectionTitle}>Transaction</Text>
                <TouchableOpacity onPress={onViewAll}>
                    <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={transactions}
                renderItem={renderTransaction}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }} // Add padding if needed
                style={{ flex: 1 }} // Add this line
            />
        </View>
    );
};

export default TransactionList;

// Dummy data
export const dummyTransactions: Transaction[] = [
    {
        id: '1',
        type: 'commission',
        title: 'Commission Earned',
        description: '1 Sep 9:29',
        amount: 5500,
        date: '2024-09-01',
        status: 'success',
    },
    {
        id: '2',
        type: 'withdrawal',
        title: 'Withdrawal',
        description: '1 Sep 9:29',
        amount: -95000,
        date: '2024-09-01',
        status: 'failed',
    },
    {
        id: '3',
        type: 'commission',
        title: 'Commission Earned',
        description: '1 Sep 9:29',
        amount: 38000,
        date: '2024-09-01',
        status: 'success',
    },
    {
        id: '4',
        type: 'withdrawal',
        title: 'Withdrawal',
        description: '1 Sep 9:29',
        amount: -95000,
        date: '2024-09-01',
        status: 'failed',
    },
];

const styles = StyleSheet.create({
    container: {
        flex: 1, // Add this
        paddingHorizontal: 20,
        paddingTop: 10,
        backgroundColor: '#fdfbfbff'
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333333',
    },
    viewAllText: {
        fontSize: 16,
        color: '#ed853aff',
        fontWeight: '500',
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#0a6d0aff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    transactionIcon: {
        fontSize: 24,
    },
    transactionInfo: {
        flex: 1,
    },
    transactionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    transactionDescription: {
        fontSize: 14,
        color: '#666',
    },
    transactionRight: {
        alignItems: 'flex-end',
    },
    transactionAmount: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    transactionStatus: {
        fontSize: 12,
        fontWeight: '500',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        backgroundColor: '#ffffffff',
    },
});