import { StyleSheet, View } from 'react-native';
import React from 'react';
import HomeScreen from '@/components/screens/HomeScreen';

const index = () => {
  return (
    <View style={styles.container}>
      <HomeScreen/>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fef9f9ff',
  }
})