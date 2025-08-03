import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import Icon from '@expo/vector-icons/MaterialIcons'

const LocationTrackingCard = () => {
  const [searchText, setSearchText] = useState('')
  return (
    <View style={styles.container}>
      {/* Location Section */}
      <View style={styles.locationSection}>
        <View style={styles.locationIcon}>
          <Icon name="location-on" size={20} color="#FFFFFF" />
        </View>
        <View style={styles.locationInfo}>
          <Text style={styles.locationLabel}>Your Location</Text>
          <Text style={styles.locationValue}>Jinja, Kampala</Text>
        </View>
        <TouchableOpacity style={styles.notificationIcon}>
          <Icon name="notifications" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      
      {/* Tracking Section */}
      <View style={styles.trackingSection}>
        
        {/* Search Input Area */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputWrapper}>
            <Icon name="search" size={18} color="rgba(255, 255, 255, 0.7)" style={styles.searchInputIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Enter tracking code"
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              value={searchText}
              onChangeText={setSearchText}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchText.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => setSearchText('')}
              >
                <Icon name="clear" size={18} color="rgba(255, 255, 255, 0.7)" />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Icon name="arrow-forward" size={20} color="#22C55E" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default LocationTrackingCard

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#997707ff',
    borderRadius: 16,
    padding: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  locationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  locationIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  locationInfo: {
    flex: 1,
  },
  locationLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.9,
    marginBottom: 2,
  },
  locationValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  notificationIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackingSection: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  trackingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchInputIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '400',
    paddingVertical: 4,
  },
  clearButton: {
    padding: 4,
  },
  searchButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  trackingInfo: {
    flex: 1,
  },
  trackingLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  toggleIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
})