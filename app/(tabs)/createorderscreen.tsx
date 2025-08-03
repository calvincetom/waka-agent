import { StyleSheet, View } from 'react-native'
import React from 'react'
import CreateOrderScreen from '@/components/orders/CreateOrderScreen'

const OrderCreateScreen = () => {
  return (
      <View style={styles.container}>
        <CreateOrderScreen />
      </View>
  )
}

export default OrderCreateScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111112ff', // Match the background color from your component
  }
})