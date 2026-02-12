import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Phone, ArrowRight } from 'lucide-react-native';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors } from '../../constants/Colors';

export default function LoginScreen() {
    const [phoneNumber, setPhoneNumber] = useState('');
    const router = useRouter();
    const login = useAuthStore((state) => state.login);

    const handleSendOtp = async () => {
        if (phoneNumber.length < 10) {
            Alert.alert('Invalid Number', 'Please enter a valid 10-digit mobile number');
            return;
        }

        await login(phoneNumber);
        router.push({ pathname: '/(auth)/otp', params: { phone: phoneNumber } });
    };

    return (
        <SafeAreaView className="flex-1 bg-white p-6 justify-center">
            <View className="mb-10">
                <Text className="text-3xl font-bold text-gray-900">Welcome Back</Text>
                <Text className="text-gray-500 mt-2 text-base">
                    Sign in to access your dashboard and sales.
                </Text>
            </View>

            <View className="space-y-4">
                <View className="flex-row items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
                    <Phone size={20} color={Colors.textLight} />
                    <Text className="ml-2 text-gray-500 font-medium">+91</Text>
                    <TextInput
                        className="flex-1 ml-2 text-lg text-gray-900"
                        placeholder="Mobile Number"
                        keyboardType="phone-pad"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                        maxLength={10}
                    />
                </View>

                <TouchableOpacity
                    className="bg-blue-600 py-4 rounded-xl flex-row justify-center items-center shadow-md shadow-blue-200"
                    onPress={handleSendOtp}
                >
                    <Text className="text-white font-bold text-lg mr-2">Send OTP</Text>
                    <ArrowRight size={20} color="white" />
                </TouchableOpacity>
            </View>

            <Text className="text-center text-gray-400 mt-6 text-sm">
                By continuing, you agree to our Terms & Privacy Policy.
            </Text>
        </SafeAreaView>
    );
}
