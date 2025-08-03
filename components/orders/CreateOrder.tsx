// components/orders/CreateOrder.tsx
import { Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { PlusCircleIcon } from 'react-native-heroicons/solid'
import { useRouter } from 'expo-router'

const CreateOrder = () => {
  const router = useRouter();

  const handleCreateOrder = () => {
    router.push('/createorderscreen' as const); // Add 'as const' to ensure type safety
  };

  return (
    <TouchableOpacity onPress={handleCreateOrder}>
      <View className='flex flex-row bg-black items-center justify-center p-4 m-4 rounded-lg' >
        <PlusCircleIcon color={"white"}/>
        <Text className='text-xl font-bold text-white px-2 '>Create Order</Text>
      </View>
    </TouchableOpacity>
  )
}

export default CreateOrder