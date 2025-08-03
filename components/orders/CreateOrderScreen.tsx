import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { 
  PaperAirplaneIcon, 
  ArrowLeftIcon, 
  ArrowRightIcon,
  CheckCircleIcon 
} from 'react-native-heroicons/solid';

interface OrderDetails {
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  receiverArea: string;
  receiverLocation: string;
  packageDescription: string;
}

const CreateOrderScreen: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    senderName: '',
    senderPhone: '',
    receiverName: '',
    receiverPhone: '',
    receiverArea: '',
    receiverLocation: '',
    packageDescription: '',
  });

  const totalSteps = 3;

  const handleInputChange = (field: keyof OrderDetails, value: string) => {
    setOrderDetails(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return orderDetails.senderName.trim() !== '' && orderDetails.senderPhone.trim() !== '';
      case 2:
        return orderDetails.receiverName.trim() !== '' && 
               orderDetails.receiverPhone.trim() !== '' && 
               orderDetails.receiverArea.trim() !== '' && 
               orderDetails.receiverLocation.trim() !== '';
      case 3:
        return orderDetails.packageDescription.trim() !== '';
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps && isStepValid(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleProceedToPayment = () => {
    console.log('Proceeding to payment with:', orderDetails);
  };

  const renderStepIndicator = () => (
    <View className="flex-row justify-center items-center mb-8">
      {[1, 2, 3].map((step) => (
        <View key={step} className="flex-row items-center">
          <View className={`w-10 h-10 rounded-full flex items-center justify-center ${
            step < currentStep 
              ? 'bg-green-500' 
              : step === currentStep 
                ? 'bg-blue-500' 
                : 'bg-gray-300'
          }`}>
            {step < currentStep ? (
              <CheckCircleIcon size={24} color="white" />
            ) : (
              <Text className={`text-sm font-bold ${
                step === currentStep ? 'text-white' : 'text-gray-600'
              }`}>
                {step}
              </Text>
            )}
          </View>
          {step < totalSteps && (
            <View className={`w-12 h-1 mx-2 ${
              step < currentStep ? 'bg-green-500' : 'bg-gray-300'
            }`} />
          )}
        </View>
      ))}
    </View>
  );

  const renderStep1 = () => (
    <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
      <Text className="text-xl font-semibold text-gray-800 mb-4">Sender Details</Text>
      
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-2">Full Name</Text>
        <TextInput
          className="border border-gray-200 rounded-lg px-3 py-3 text-base text-gray-700 bg-gray-50"
          placeholder="Enter sender's full name"
          placeholderTextColor="#888"
          value={orderDetails.senderName}
          onChangeText={(value) => handleInputChange('senderName', value)}
        />
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-2">Phone Number</Text>
        <TextInput
          className="border border-gray-200 rounded-lg px-3 py-3 text-base text-gray-700 bg-gray-50"
          placeholder="Enter sender's phone number"
          placeholderTextColor="#888"
          value={orderDetails.senderPhone}
          onChangeText={(value) => handleInputChange('senderPhone', value)}
          keyboardType="phone-pad"
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
      <Text className="text-xl font-semibold text-gray-800 mb-4">Receiver Details</Text>
      
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-2">Full Name</Text>
        <TextInput
          className="border border-gray-200 rounded-lg px-3 py-3 text-base text-gray-700 bg-gray-50"
          placeholder="Enter receiver's full name"
          placeholderTextColor="#888"
          value={orderDetails.receiverName}
          onChangeText={(value) => handleInputChange('receiverName', value)}
        />
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-2">Phone Number</Text>
        <TextInput
          className="border border-gray-200 rounded-lg px-3 py-3 text-base text-gray-700 bg-gray-50"
          placeholder="Enter receiver's phone number"
          placeholderTextColor="#888"
          value={orderDetails.receiverPhone}
          onChangeText={(value) => handleInputChange('receiverPhone', value)}
          keyboardType="phone-pad"
        />
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-2">Area</Text>
        <TextInput
          className="border border-gray-200 rounded-lg px-3 py-3 text-base text-gray-700 bg-gray-50"
          placeholder="Enter receiver's area (e.g., Jinja)"
          placeholderTextColor="#888"
          value={orderDetails.receiverArea}
          onChangeText={(value) => handleInputChange('receiverArea', value)}
        />
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-2">Detailed Location</Text>
        <TextInput
          className="border border-gray-200 rounded-lg px-3 py-3 text-base text-gray-700 bg-gray-50 min-h-20"
          placeholder="Enter detailed location/address"
          placeholderTextColor="#888"
          value={orderDetails.receiverLocation}
          onChangeText={(value) => handleInputChange('receiverLocation', value)}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
      <Text className="text-xl font-semibold text-gray-800 mb-4">Package Details</Text>
      
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-2">Package Description</Text>
        <TextInput
          className="border border-gray-200 rounded-lg px-3 py-3 text-base text-gray-700 bg-gray-50 min-h-24"
          placeholder="Describe the package contents and any special instructions"
          placeholderTextColor="#888"
          value={orderDetails.packageDescription}
          onChangeText={(value) => handleInputChange('packageDescription', value)}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>
    </View>
  );

  const renderNavigationButtons = () => (
    <View className="flex-row justify-between items-center mt-6">
      {/* Previous Button */}
      <TouchableOpacity
        className={`flex-row items-center justify-center px-6 py-3 rounded-lg ${
          currentStep === 1 ? 'bg-gray-200' : 'bg-gray-600'
        }`}
        onPress={handlePrevious}
        disabled={currentStep === 1}
      >
        <ArrowLeftIcon 
          size={16} 
          color={currentStep === 1 ? "#888" : "white"} 
        />
        <Text className={`ml-2 font-medium ${
          currentStep === 1 ? 'text-gray-500' : 'text-white'
        }`}>
          Previous
        </Text>
      </TouchableOpacity>

      {/* Next/Proceed Button */}
      {currentStep < totalSteps ? (
        <TouchableOpacity
          className={`flex-row items-center justify-center px-6 py-3 rounded-lg ${
            isStepValid(currentStep) ? 'bg-blue-600' : 'bg-gray-300'
          }`}
          onPress={handleNext}
          disabled={!isStepValid(currentStep)}
        >
          <Text className={`mr-2 font-medium ${
            isStepValid(currentStep) ? 'text-white' : 'text-gray-500'
          }`}>
            Next
          </Text>
          <ArrowRightIcon 
            size={16} 
            color={isStepValid(currentStep) ? "white" : "#888"} 
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          className={`flex-row items-center justify-center px-6 py-4 rounded-lg ${
            isStepValid(currentStep) ? 'bg-green-600 shadow-lg' : 'bg-gray-300'
          }`}
          onPress={handleProceedToPayment}
          disabled={!isStepValid(currentStep)}
        >
          <PaperAirplaneIcon 
            size={20} 
            color={isStepValid(currentStep) ? "white" : "#888"} 
          />
          <Text className={`ml-2 text-base font-semibold ${
            isStepValid(currentStep) ? 'text-white' : 'text-gray-500'
          }`}>
            Proceed to Payment
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-gray-100"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="p-4 pb-8">
          {/* Header */}
          <View className="mb-6">
            <Text className="text-2xl font-bold text-gray-800 mb-2">Create New Order</Text>
            <Text className="text-sm text-gray-600 leading-5">
              Step {currentStep} of {totalSteps}: Complete the form to create your delivery order
            </Text>
          </View>

          {/* Step Indicator */}
          {renderStepIndicator()}

          {/* Step Content */}
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}

          {/* Navigation Buttons */}
          {renderNavigationButtons()}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CreateOrderScreen;