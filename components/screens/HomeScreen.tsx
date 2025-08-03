import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserProfileHeader from '../common/UserProfileHeader'
import LocationTrackingCard from '../tracking/LocationTrackingCard'
import RecentShipping from '../tracking/RecentShipping'
import CreateOrder from '../orders/CreateOrder'

const HomeScreen = () => {
  return (
    <View>
      <UserProfileHeader />
      <LocationTrackingCard/>
      <CreateOrder/>
      <RecentShipping/>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})