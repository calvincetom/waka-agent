import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface ShippingItem {
  id: string;
  idNumber: string;
  status: string;
  statusColor: string;
  iconColor: string;
  paymentStatus: 'Paid' | 'COD';
  paymentColor: string;
}

const RecentShipping = () => {
  const router = useRouter();

  // Mock data for shipping items with updated statuses
  const shippingData: ShippingItem[] = [
    {
      id: '1',
      idNumber: 'A425HYJ8',
      status: 'On the way',
      statusColor: '#ff8c42',
      iconColor: '#ff8c42',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '2',
      idNumber: 'A153KOJ2',
      status: 'Collected',
      statusColor: '#4caf50',
      iconColor: '#4caf50',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
    {
      id: '3',
      idNumber: 'A153KOJ3',
      status: 'Collected',
      statusColor: '#4caf50',
      iconColor: '#4caf50',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '4',
      idNumber: 'B789XYZ3',
      status: 'On the way',
      statusColor: '#ff8c42',
      iconColor: '#ff8c42',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
    {
      id: '5',
      idNumber: 'C456DEF9',
      status: 'Returned',
      statusColor: '#f44336',
      iconColor: '#f44336',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '6',
      idNumber: 'D321GHI7',
      status: 'On the way',
      statusColor: '#ff8c42',
      iconColor: '#ff8c42',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '7',
      idNumber: 'E654JKL1',
      status: 'Collected',
      statusColor: '#4caf50',
      iconColor: '#4caf50',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
    {
      id: '8',
      idNumber: 'F987MNO5',
      status: 'Returned',
      statusColor: '#f44336',
      iconColor: '#f44336',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
  ];

  const handleItemPress = (item: ShippingItem) => {
    if (item.status === 'On the way') {
      // Navigate to package detail screen with the tracking number
      router.push({
        pathname: '/package-detail',
        params: { trackingNumber: item.idNumber }
      });
    }
  };

  const renderShippingItem = ({ item, index }: { item: ShippingItem; index: number }) => (
    <View>
      <TouchableOpacity 
        style={styles.shippingItem}
        onPress={() => handleItemPress(item)}
        activeOpacity={item.status === 'On the way' ? 0.7 : 1}
      >
        <View style={styles.itemContent}>
          <View style={[styles.iconContainer, { backgroundColor: item.iconColor + '20' }]}>
            <MaterialCommunityIcons 
              name="package-variant-closed" 
              size={24} 
              color={item.iconColor}
            />
          </View>
          
          <View style={styles.textContainer}>
            <Text style={styles.idLabel}>ID NUMBER</Text>
            <Text style={styles.idNumber}>{item.idNumber}</Text>
            
            {/* Payment Status */}
            <View style={styles.paymentContainer}>
              <View style={[styles.paymentBadge, { backgroundColor: item.paymentColor + '20' }]}>
                <Text style={[styles.paymentText, { color: item.paymentColor }]}>
                  {item.paymentStatus}
                </Text>
              </View>
            </View>
          </View>
          
          <View style={styles.statusContainer}>
            <Text style={[styles.status, { color: item.statusColor }]}>
              {item.status}
            </Text>
            {item.status === 'On the way' && (
              <MaterialCommunityIcons 
                name="chevron-right" 
                size={16} 
                color="#666666" 
                style={styles.chevron}
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
      {index < shippingData.length - 1 && <View style={styles.separator} />}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recent Deliveries</Text>
        <TouchableOpacity 
          style={styles.seeAllButton}
          onPress={() => router.push('/deliveries')}
        >
          <Text style={styles.seeAllText}>See all</Text>
          <MaterialCommunityIcons 
            name="chevron-right" 
            size={20} 
            color="#4caf50" 
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.listContainer}>
        <FlatList
          data={shippingData}
          renderItem={renderShippingItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          scrollEnabled={true}
          style={styles.flatList}
          contentContainerStyle={styles.flatListContent}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={10}
          removeClippedSubviews={true}
          getItemLayout={(data, index) => ({
            length: 85, // Increased height to accommodate payment status
            offset: 85 * index,
            index,
          })}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffffff',
    borderRadius: 12,
    padding: 16,
    margin: 16,
    height: 440, // Increased to accommodate payment status
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#030000ff',
    fontSize: 18,
    fontWeight: '600',
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    color: '#4caf50',
    fontSize: 14,
    fontWeight: '500',
    marginRight: 4,
  },
  listContainer: {
    flex: 1,
  },
  flatList: {
    flex: 1,
  },
  flatListContent: {
    paddingBottom: 8,
  },
  shippingItem: {
    backgroundColor: '#ffffffff',
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  idLabel: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '400',
    marginBottom: 2,
  },
  idNumber: {
    color: '#140808ff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  paymentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  paymentText: {
    fontSize: 11,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  status: {
    fontSize: 14,
    fontWeight: '500',
  },
  chevron: {
    marginLeft: 4,
  },
  separator: {
    height: 1,
    backgroundColor: '#333333',
    marginLeft: 64,
  },
});

export default RecentShipping;