import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  Image,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import PaymentModal from './PaymentModal';

const { width, height } = Dimensions.get('window');

interface PaymentMethod {
  id: string;
  name: string;
  type: 'cash' | 'airtel' | 'momo';
  icon?: string;
}

interface DeliveryDetailsModalProps {
  visible: boolean;
  onClose: () => void;
  deliveryItem: {
    id: string;
    idNumber: string;
    trackingNumber: string;
    dateShipped: string;
    location: string;
    status: string;
    paymentStatus: 'Paid' | 'COD';
  };
  onProcessPayment?: () => void;
}

const DeliveryDetailsModal: React.FC<DeliveryDetailsModalProps> = ({
  visible,
  onClose,
  deliveryItem,
  onProcessPayment,
}) => {
  const slideAnim = useRef(new Animated.Value(height)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    if (visible) {
      // Show modal animation
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Hide modal animation
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const handleProcessPayment = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentConfirm = (method: PaymentMethod, mobileNumber: string) => {
    console.log('Payment confirmed:', method, mobileNumber);
    
    // Close payment modal first
    setShowPaymentModal(false);
    
    // Use setTimeout to avoid state update conflicts
    setTimeout(() => {
      if (onProcessPayment) {
        onProcessPayment();
      }
    }, 100);
  };

  const handlePaymentModalClose = () => {
    setShowPaymentModal(false);
  };

  const isPendingCOD = deliveryItem.status === 'Pending' && deliveryItem.paymentStatus === 'COD';

  return (
    <>
      <Modal
        visible={visible}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={handleClose}
      >
        <StatusBar backgroundColor="rgba(0,0,0,0.8)" barStyle="light-content" />
        
        {/* Backdrop */}
        <Animated.View style={[styles.backdrop, { opacity: opacityAnim }]}>
          <TouchableOpacity
            style={styles.backdropTouchable}
            activeOpacity={1}
            onPress={handleClose}
          />
        </Animated.View>

        {/* Modal Content */}
        <Animated.View
          style={[
            styles.modalContainer,
            {
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleClose} style={styles.backButton}>
              <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.callButton}>
              <MaterialCommunityIcons name="phone" size={18} color="#ffffff" />
              <Text style={styles.callText}>Call Recipient</Text>
            </TouchableOpacity>
          </View>

          {/* Map Section */}
          <View style={styles.mapContainer}>
            <Image
              source={require('../../assets/images/map.jpg')}
              style={styles.mapImage}
              resizeMode="cover"
            />
            
            {/* Arrival Info Overlay */}
            <View style={styles.arrivalOverlay}>
              <View style={styles.arrivalBubble}>
                <Text style={styles.arrivalText}>Arrival in</Text>
                <Text style={styles.arrivalTime}>15 minutes</Text>
              </View>
            </View>

            {/* Location Markers */}
            <View style={styles.startMarker}>
              <Text style={styles.markerText}>HD</Text>
            </View>
            
            <View style={styles.endMarker}>
              <Text style={styles.markerText}>LB</Text>
            </View>

            {/* Timeline */}
            <View style={styles.timeline}>
              <View style={styles.timelineStart}>
                <Text style={styles.timelineDate}>16 Aug 2025</Text>
                <Text style={styles.timelineTime}>00:00 AM</Text>
              </View>
              
              <View style={styles.timelineLine}>
                <View style={styles.dottedLine} />
              </View>
              
              <View style={styles.timelineEnd}>
                <Text style={styles.timelineDate}>16 Aug 2025</Text>
                <Text style={styles.timelineTime}>00:00 AM</Text>
                <View style={styles.maxBadge}>
                  <Text style={styles.maxText}>MAX</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Package Details */}
          <View style={styles.detailsContainer}>
            <View style={styles.packageInfo}>
              <View style={styles.packageDetail}>
                <Text style={styles.detailLabel}>Package Number</Text>
                <Text style={styles.packageNumber}>#{deliveryItem.idNumber}</Text>
              </View>
              
              <View style={styles.etaDetail}>
                <Text style={styles.detailLabel}>Max ETA</Text>
                <Text style={styles.etaTime}>1.5 Hours Left</Text>
              </View>
            </View>

            {/* Delivery Status Section */}
            <View style={styles.statusSection}>
              <Text style={styles.statusTitle}>Delivery Status</Text>
              
              <View style={styles.statusTimeline}>
                <View style={styles.statusItem}>
                  <View style={styles.statusIcon}>
                    <Text style={styles.statusNumber}>1</Text>
                  </View>
                  <View style={styles.statusContent}>
                    <Text style={styles.statusText}>Delivery Status</Text>
                    <Text style={styles.statusTime}>Max Eta: 1.5 Hours</Text>
                  </View>
                </View>
                
                <View style={styles.statusConnector} />
                
                <View style={styles.statusItem}>
                  <View style={styles.statusIcon}>
                    <Text style={styles.statusNumber}>2</Text>
                  </View>
                  <View style={styles.statusContent}>
                    <Text style={styles.statusText}>Sort & Process at UG Warehouse</Text>
                    <Text style={styles.statusTime}>16 August, 00:00 AM</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Action Button */}
            <View style={styles.actionContainer}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={isPendingCOD ? handleProcessPayment : undefined}
              >
                <Text style={styles.actionButtonText}>
                  {isPendingCOD ? 'Process Payment' : 'Already Paid'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Handle */}
          <View style={styles.bottomHandle} />
        </Animated.View>
      </Modal>

      {/* Payment Modal */}
      <PaymentModal
        visible={showPaymentModal}
        onClose={handlePaymentModalClose}
        deliveryAmount={15000}
        onPaymentConfirm={handlePaymentConfirm}
      />
    </>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  backdropTouchable: {
    flex: 1,
  },
  modalContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 50,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 158, 28, 0.97)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  callText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  mapContainer: {
    height: 280,
    position: 'relative',
    marginHorizontal: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  arrivalOverlay: {
    position: 'absolute',
    top: 20,
    left: 20,
  },
  arrivalBubble: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  arrivalText: {
    color: '#ffffff',
    fontSize: 12,
    opacity: 0.8,
  },
  arrivalTime: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  startMarker: {
    position: 'absolute',
    bottom: 60,
    left: 30,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  endMarker: {
    position: 'absolute',
    bottom: 60,
    right: 30,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  markerText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
  timeline: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  timelineStart: {
    alignItems: 'flex-start',
  },
  timelineEnd: {
    alignItems: 'flex-end',
    position: 'relative',
  },
  timelineDate: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  timelineTime: {
    color: '#ffffff',
    fontSize: 11,
    opacity: 0.8,
  },
  timelineLine: {
    flex: 1,
    marginHorizontal: 20,
  },
  dottedLine: {
    height: 2,
    backgroundColor: '#ffffff',
    opacity: 0.5,
  },
  maxBadge: {
    position: 'absolute',
    top: -8,
    right: -5,
    backgroundColor: '#ff4757',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  maxText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: '700',
  },
  detailsContainer: {
    flex: 1,
    backgroundColor: '#000000',
    marginTop: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
    paddingHorizontal: 20,
  },
  packageInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  packageDetail: {
    flex: 1,
  },
  etaDetail: {
    flex: 1,
    alignItems: 'flex-end',
  },
  detailLabel: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 4,
  },
  packageNumber: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  etaTime: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  statusSection: {
    marginBottom: 32,
  },
  statusTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  statusTimeline: {
    position: 'relative',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  statusIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  statusNumber: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '700',
  },
  statusContent: {
    flex: 1,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  statusTime: {
    color: '#888888',
    fontSize: 14,
  },
  statusConnector: {
    position: 'absolute',
    left: 11,
    top: 24,
    width: 2,
    height: 20,
    backgroundColor: '#333333',
  },
  actionContainer: {
    paddingBottom: 40,
  },
  actionButton: {
    backgroundColor: '#90d309ff',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#1a0808ff',
    fontSize: 16,
    fontWeight: '900',
  },
  bottomHandle: {
    position: 'absolute',
    bottom: 8,
    left: '50%',
    marginLeft: -20,
    width: 40,
    height: 4,
    backgroundColor: '#333333',
    borderRadius: 2,
  },
});

export default DeliveryDetailsModal;