import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PencilIcon, TruckIcon, CheckCircleIcon, MapPinIcon } from 'react-native-heroicons/outline';
import { CheckCircleIcon as CheckCircleIconSolid } from 'react-native-heroicons/solid';

interface TimelineItem {
  id: string;
  status: string;
  location: string;
  date: string;
  isCompleted: boolean;
  isActive: boolean;
  icon: 'created' | 'onway' | 'delivered' | 'arrived' | 'sent' | 'received';
}

interface PackageTrackingTimelineProps {
  title?: string;
}

const PackageTrackingTimeline: React.FC<PackageTrackingTimelineProps> = ({
  title = "My package"
}) => {
  const timelineData: TimelineItem[] = [
    {
      id: '1',
      status: 'Created',
      location: 'KAMPALA, 67847 Jinja',
      date: '29 July 2025',
      isCompleted: true,
      isActive: false,
      icon: 'created'
    },
    {
      id: '2',
      status: 'On the way',
      location: 'Jinja',
      date: '',
      isCompleted: true,
      isActive: true,
      icon: 'onway'
    },
    {
      id: '3',
      status: 'Expected Delivery',
      location: '',
      date: '31 July 2025',
      isCompleted: false,
      isActive: false,
      icon: 'delivered'
    },
    {
      id: '4',
      status: 'Arrival at the sorting center',
      location: '',
      date: '16 July 2025',
      isCompleted: false,
      isActive: false,
      icon: 'arrived'
    },
    {
      id: '5',
      status: 'Send to kamuli',
      location: '',
      date: '1 August 2025',
      isCompleted: false,
      isActive: false,
      icon: 'sent'
    },
    {
      id: '6',
      status: 'kamuli',
      location: '',
      date: '',
      isCompleted: false,
      isActive: false,
      icon: 'arrived'
    },
    {
      id: '7',
      status: 'Final Delivery',
      location: 'KAMULI, 188047 OTTE ST.',
      date: '',
      isCompleted: false,
      isActive: false,
      icon: 'received'
    }
  ];

  const getIcon = (iconType: string, isCompleted: boolean, isActive: boolean) => {
    const iconProps = {
      size: 20,
      color: isActive ? '#ff8c42' : isCompleted ? '#4ade80' : '#666666'
    };

    switch (iconType) {
      case 'created':
        return <PencilIcon {...iconProps} />;
      case 'onway':
        return <TruckIcon {...iconProps} />;
      case 'delivered':
        return isCompleted ? <CheckCircleIconSolid {...iconProps} /> : <CheckCircleIcon {...iconProps} />;
      case 'arrived':
        return <MapPinIcon {...iconProps} />;
      case 'sent':
        return <TruckIcon {...iconProps} />;
      case 'received':
        return <CheckCircleIcon {...iconProps} />;
      default:
        return <CheckCircleIcon {...iconProps} />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <PencilIcon size={20} color="#ffffff" />
      </View>
      
      <View style={styles.timeline}>
        {timelineData.map((item, index) => (
          <View key={item.id} style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <View style={[
                styles.iconContainer,
                {
                  backgroundColor: item.isActive ? '#ff8c42' + '20' : 
                                   item.isCompleted ? '#4ade80' + '20' : '#666666' + '20'
                }
              ]}>
                {getIcon(item.icon, item.isCompleted, item.isActive)}
              </View>
              {index < timelineData.length - 1 && (
                <View style={[
                  styles.connector,
                  { backgroundColor: item.isCompleted ? '#ff8c42' : '#333333' }
                ]} />
              )}
            </View>
            
            <View style={styles.timelineContent}>
              <View style={styles.statusRow}>
                <Text style={[
                  styles.status,
                  {
                    color: item.isActive ? '#ff8c42' : 
                           item.isCompleted ? '#ffffff' : '#666666'
                  }
                ]}>
                  {item.status}
                </Text>
                {item.date && (
                  <Text style={styles.date}>{item.date}</Text>
                )}
              </View>
              {item.location && (
                <Text style={styles.location}>{item.location}</Text>
              )}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  timeline: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 16,
    position: 'relative',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  connector: {
    position: 'absolute',
    top: 40,
    width: 2,
    height: 24,
    zIndex: 1,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 8,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  status: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  date: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '400',
  },
  location: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 2,
  },
});

export default PackageTrackingTimeline;