import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeftIcon, ArrowRightIcon } from 'react-native-heroicons/outline';

export default function OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isVerified, setIsVerified] = useState(false);
  const [timer, setTimer] = useState(60);
  const router = useRouter();
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  useEffect(() => {
    if (otp.every(digit => digit !== '')) {
      setTimeout(() => {
        handleVerify();
      }, 500);
    }
  }, [otp]);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setIsVerified(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }, 300);
  };

  const handleContinue = () => {
    router.replace('/(tabs)');
  };

  const handleResend = () => {
    setTimer(60);
    setOtp(['', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const handleBack = () => {
    router.back();
  };

  if (isVerified) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <Animated.View
          className="flex-1 justify-center items-center px-10"
          style={{ opacity: fadeAnim }}
        >
          {/* Success Icon */}
          <View className="relative mb-16">
            <View className="w-28 h-28 rounded-full bg-green-600 justify-center items-center shadow-lg">
              <Text className="text-white text-4xl font-bold">✓</Text>
            </View>
            {/* Particles */}
            <View className="absolute -top-10 -left-10 w-48 h-48">
              <View className="absolute top-5 left-7 w-2 h-2 rounded-full bg-pink-300 opacity-60" />
              <View className="absolute top-10 right-5 w-2 h-2 rounded-full bg-blue-300 opacity-60" />
              <View className="absolute bottom-7 left-5 w-2 h-2 rounded-full bg-yellow-300 opacity-60" />
              <View className="absolute bottom-12 right-7 w-2 h-2 rounded-full bg-purple-300 opacity-60" />
            </View>
          </View>

          {/* Success Content */}
          <View className="items-center mb-16">
            <Text className="text-black text-3xl font-bold mb-4">Success</Text>
            <Text className="text-gray-500 text-base text-center leading-6">
              Your agent account has been{'\n'}successfully verified.
            </Text>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            className="bg-black rounded-full py-4 px-10 min-w-[200px] items-center"
            onPress={handleContinue}
          >
            <View className="flex-row items-center">
              <Text className="text-white text-base font-semibold tracking-wider mr-2">
                CONTINUE
              </Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 px-5">
        {/* Header */}
        <View className="flex-row items-center justify-between pt-5 mb-10">
          <TouchableOpacity onPress={handleBack} className="w-10 h-10 justify-center items-center">
            <ArrowLeftIcon color="#1a1a1a" size={24} />
          </TouchableOpacity>
          <Text className="text-black text-lg font-semibold">Verify Agent Code</Text>
          <View className="w-10" />
        </View>

        {/* Illustration */}
        <View className="items-center mb-10">
          <View className="p-4 bg-yellow-400 rounded-xl justify-center items-center shadow-md">
            <Text className="text-3xl text-slate-100">PICKUPWAKA</Text>
          </View>
        </View>

        {/* Title and Description */}
        <View className="items-center mb-10">
          <Text className="text-black text-3xl font-bold mb-3">Enter verification code</Text>
          <Text className="text-gray-500 text-base text-center leading-6">
            Code sent to your registered{'\n'}agent mobile number
          </Text>
        </View>

        {/* OTP Input */}
        <Animated.View
          className="flex-row justify-between px-5 mb-10"
          style={{ transform: [{ scale: scaleAnim }] }}
        >
          {otp.map((digit, index) => (
            <View key={index} className="items-center">
              <TextInput
                ref={(ref) => {
                  if (ref) {
                    inputRefs.current[index] = ref;
                  }
                }}
                className="absolute opacity-0 w-14 h-14"
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="numeric"
                maxLength={1}
                selectTextOnFocus
              />
              <Text className="text-purple-600 text-3xl font-bold w-14 h-14 text-center leading-[56px]">
                {digit || ''}
              </Text>
              <View className="w-10 h-1 bg-black rounded-md mt-2" />
            </View>
          ))}
        </Animated.View>

        {/* Continue Button */}
        <TouchableOpacity
          className={`rounded-full py-4 mx-5 mb-8 flex flex-row justify-center items-center ${otp.every(digit => digit) ? 'bg-black' : 'bg-black'}`}
          onPress={handleVerify}
          disabled={!otp.every(digit => digit)}
        >
          <Text className="text-white  items-center font-semibold tracking-wider">
            CONTINUE 
          </Text>
          <Text className='ml-3'>
            <ArrowRightIcon color="white" size={16}  />
          </Text>
        </TouchableOpacity>

        {/* Resend Code */}
        <View className="flex-row justify-center items-center">
          <Text className="text-gray-500 text-sm">Didn't receive code? </Text>
          <TouchableOpacity onPress={handleResend} disabled={timer > 0}>
            <Text className={`text-sm font-semibold ${timer > 0 ? 'text-gray-400' : 'text-purple-600'}`}>
              {timer > 0 ? `Resend (${timer}s)` : 'Resend'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}