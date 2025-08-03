import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import DeliveryDetailsModal from '../modals/DeliveryDetailsModal';

const { width } = Dimensions.get('window');

interface DeliveryItem {
  id: string;
  idNumber: string;
  trackingNumber: string;
  dateShipped: string;
  location: string;
  status: 'All' | 'Collected' | 'In Delivery' | 'Uncollected' | 'Returns';
  statusColor: string;
  paymentStatus: 'Paid' | 'COD';
  paymentColor: string;
}

type FilterType = 'All' | 'Collected' | 'In Delivery' | 'Uncollected' | 'Returns';

const DeliveriesScreenComponent = () => {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryItem | null>(null);

  // Mock data for all delivery items
  const allDeliveries: DeliveryItem[] = [
    {
      id: '1',
      idNumber: 'JK126K532',
      trackingNumber: '34589762',
      dateShipped: '13 Jul, 2024',
      location: 'Jinja',
      status: 'In Delivery',
      statusColor: '#ff8c42',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '2',
      idNumber: 'JK126K533',
      trackingNumber: '34589763',
      dateShipped: '12 Jul, 2024',
      location: 'Nairobi',
      status: 'Collected',
      statusColor: '#4caf50',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
    {
      id: '3',
      idNumber: 'JK126K534',
      trackingNumber: '34589764',
      dateShipped: '11 Jul, 2024',
      location: 'Mombasa',
      status: 'Collected',
      statusColor: '#4caf50',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '4',
      idNumber: 'JK126K535',
      trackingNumber: '34589765',
      dateShipped: '10 Jul, 2024',
      location: 'Kisumu',
      status: 'In Delivery',
      statusColor: '#ff8c42',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
    {
      id: '5',
      idNumber: 'JK126K536',
      trackingNumber: '34589766',
      dateShipped: '09 Jul, 2024',
      location: 'Eldoret',
      status: 'Uncollected',
      statusColor: '#ffc107',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '6',
      idNumber: 'JK126K537',
      trackingNumber: '34589767',
      dateShipped: '08 Jul, 2024',
      location: 'Nakuru',
      status: 'Collected',
      statusColor: '#4caf50',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
    {
      id: '7',
      idNumber: 'JK126K538',
      trackingNumber: '34589768',
      dateShipped: '07 Jul, 2024',
      location: 'Thika',
      status: 'Returns',
      statusColor: '#f44336',
      paymentStatus: 'Paid',
      paymentColor: '#4caf50',
    },
    {
      id: '8',
      idNumber: 'JK126K539',
      trackingNumber: '34589769',
      dateShipped: '06 Jul, 2024',
      location: 'Machakos',
      status: 'In Delivery',
      statusColor: '#ff8c42',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
    // Add a pending COD delivery for testing
    {
      id: '9',
      idNumber: '1KS3582GF',
      trackingNumber: '34589770',
      dateShipped: '05 Jul, 2024',
      location: 'Nairobi',
      status: 'Uncollected',
      statusColor: '#ffc107',
      paymentStatus: 'COD',
      paymentColor: '#2196f3',
    },
  ];

  const filters: FilterType[] = ['All', 'Collected', 'In Delivery', 'Uncollected', 'Returns'];

  // Filter deliveries based on active filter
  const filteredDeliveries = allDeliveries.filter(item => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Collected') return item.status === 'Collected';
    if (activeFilter === 'In Delivery') return item.status === 'In Delivery';
    if (activeFilter === 'Uncollected') return item.status === 'Uncollected';
    if (activeFilter === 'Returns') return item.status === 'Returns';
    return true;
  });

  const handleTrackPress = (item: DeliveryItem) => {
    router.push({
      pathname: '/package-detail',
      params: { trackingNumber: item.idNumber }
    });
  };

  const handleViewDetailsPress = (item: DeliveryItem) => {
    setSelectedDelivery(item);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedDelivery(null);
  };

  const handleProcessPayment = () => {
    // Handle payment processing logic here
    console.log('Processing payment for:', selectedDelivery?.idNumber);
    // You can add navigation to payment screen or other logic
    handleCloseModal();
  };

  const renderFilterTab = (filter: FilterType) => {
    const isActive = activeFilter === filter;
    return (
      <TouchableOpacity
        key={filter}
        style={[
          styles.filterTab,
          isActive && styles.activeFilterTab
        ]}
        onPress={() => setActiveFilter(filter)}
      >
        <Text style={[
          styles.filterText,
          isActive && styles.activeFilterText
        ]}>
          {filter}
        </Text>
        {isActive && <View style={styles.activeIndicator} />}
      </TouchableOpacity>
    );
  };

  const renderDeliveryCard = ({ item, index }: { item: DeliveryItem; index: number }) => {
    const isInDelivery = item.status === 'In Delivery';
    
    return (
      <View style={[
        styles.deliveryCard,
        isInDelivery && styles.inDeliveryCard
      ]}>
        {isInDelivery && (
          <LinearGradient
            colors={['#2a2a2a', '#1a1a1a']}
            style={styles.cardGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        )}
        
        {/* Header Section */}
        <View style={styles.cardHeader}>
          <View style={styles.headerLeft}>
            <View style={[
              styles.packageIcon,
              { backgroundColor: isInDelivery ? '#ff8c42' : '#666666' }
            ]}>
              <MaterialCommunityIcons
                name="package-variant-closed"
                size={20}
                color="#ffffff"
              />
            </View>
            <View style={styles.headerInfo}>
              <Text style={[
                styles.idLabel,
                isInDelivery && styles.inDeliveryTextLight
              ]}>
                ID Number
              </Text>
              <Text style={[
                styles.idNumber,
                isInDelivery && styles.inDeliveryText
              ]} numberOfLines={1}>
                {item.idNumber}
              </Text>
            </View>
          </View>

          <View style={[
            styles.statusBadge,
            { backgroundColor: item.statusColor }
          ]}>
            <Text style={styles.statusText}>
              {item.status}
            </Text>
          </View>
        </View>

        {/* Details Section */}
        <View style={styles.cardDetails}>
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={[
                styles.detailLabel,
                isInDelivery && styles.inDeliveryTextLight
              ]}>
                Tracking Number
              </Text>
              <Text style={[
                styles.detailValue,
                isInDelivery && styles.inDeliveryText
              ]} numberOfLines={1}>
                {item.trackingNumber}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={[
                styles.detailLabel,
                isInDelivery && styles.inDeliveryTextLight
              ]}>
                Date Shipped
              </Text>
              <Text style={[
                styles.detailValue,
                isInDelivery && styles.inDeliveryText
              ]} numberOfLines={1}>
                {item.dateShipped}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={[
                styles.detailLabel,
                isInDelivery && styles.inDeliveryTextLight
              ]}>
                Location
              </Text>
              <Text style={[
                styles.detailValue,
                isInDelivery && styles.inDeliveryText
              ]} numberOfLines={1}>
                {item.location}
              </Text>
            </View>
          </View>

          {/* Payment Status */}
          <View style={styles.paymentRow}>
            <View style={[
              styles.paymentBadge,
              { backgroundColor: isInDelivery ? `${item.paymentColor}30` : `${item.paymentColor}20` }
            ]}>
              <Text style={[
                styles.paymentText,
                { color: item.paymentColor }
              ]}>
                {item.paymentStatus}
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.cardActions}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              styles.trackButton,
              { 
                borderColor: isInDelivery ? '#ff8c42' : '#e0e0e0',
                backgroundColor: isInDelivery ? 'transparent' : '#ffffff'
              }
            ]}
            onPress={() => handleTrackPress(item)}
          >
            <MaterialCommunityIcons
              name="map-marker-path"
              size={16}
              color={isInDelivery ? '#ff8c42' : '#666666'}
            />
            <Text style={[
              styles.actionButtonText,
              { color: isInDelivery ? '#ff8c42' : '#666666' }
            ]}>
              Track
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.actionButton,
              styles.detailsButton,
              { 
                backgroundColor: isInDelivery ? '#ffffff' : '#f5f5f5',
                borderWidth: isInDelivery ? 0 : 1,
                borderColor: '#e0e0e0'
              }
            ]}
            onPress={() => handleViewDetailsPress(item)}
          >
            <Text style={[
              styles.actionButtonText,
              { color: isInDelivery ? '#000000' : '#666666' }
            ]}>
              View Details
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          {filters.map(renderFilterTab)}
        </ScrollView>
      </View>

      {/* Deliveries List */}
      <FlatList
        data={filteredDeliveries}
        renderItem={renderDeliveryCard}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.deliveriesContent}
        ItemSeparatorComponent={() => <View style={styles.cardSeparator} />}
        style={styles.deliveriesList}
      />

      {/* Delivery Details Modal */}
      {selectedDelivery && (
        <DeliveryDetailsModal
          visible={modalVisible}
          onClose={handleCloseModal}
          deliveryItem={selectedDelivery}
          onProcessPayment={handleProcessPayment}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  filterContainer: {
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterScrollContent: {
    paddingHorizontal: 16,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    position: 'relative',
  },
  activeFilterTab: {
    // Styles for active tab are handled by the text
  },
  filterText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#888888',
  },
  activeFilterText: {
    color: '#ff8c42',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 16,
    right: 16,
    height: 3,
    backgroundColor: '#ff8c42',
    borderRadius: 3,
  },
  deliveriesList: {
    flex: 1,
  },
  deliveriesContent: {
    padding: 16,
    paddingBottom: 32,
  },
  deliveryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  inDeliveryCard: {
    position: 'relative',
    backgroundColor: 'transparent',
  },
  cardGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  packageIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  idLabel: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 2,
  },
  idNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    minWidth: 80,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    textTransform: 'capitalize',
  },
  cardDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailItem: {
    flex: 1,
    marginRight: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  paymentText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  trackButton: {
    borderWidth: 1,
    marginRight: 8,
  },
  detailsButton: {
    marginLeft: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  cardSeparator: {
    height: 12,
  },
  inDeliveryText: {
    color: '#ffffff',
  },
  inDeliveryTextLight: {
    color: '#cccccc',
  },
});

export default DeliveriesScreenComponent;