import { StyleSheet, View } from 'react-native'
import React from 'react'
import DeliveriesScreenComponent from '@/components/screens/DeliveriesScreenComponent'

const DeliveriesScreen = () => {
  return (
    <View style={styles.container}>
      <DeliveriesScreenComponent />
    </View>
  )
}

export default DeliveriesScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111112ff', // Match the background color from your component
  }
})