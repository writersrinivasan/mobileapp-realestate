import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/useAuthStore';

export default function OtpScreen() {
    const { phone } = useLocalSearchParams();
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const verifyOtp = useAuthStore((state) => state.verifyOtp);

    const handleVerify = async () => {
        if (otp.length !== 4) {
            Alert.alert('Invalid OTP', 'Please enter the 4-digit code sent to your phone.');
            return;
        }

        setLoading(true);
        try {
            await verifyOtp(otp);
            setLoading(false);
            // Navigate to main app
            router.replace('/(tabs)');
        } catch (error) {
            setLoading(false);
            Alert.alert('Error', 'Invalid OTP. Please try again (Use 1234).');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <TouchableOpacity onPress={() => router.back()} className="mb-6">
                <Text className="text-blue-600 font-medium">← Back</Text>
            </TouchableOpacity>

            <View className="mb-8">
                <Text className="text-2xl font-bold text-gray-900">Verify Account</Text>
                <Text className="text-gray-500 mt-2">
                    Enter the code sent to {phone}
                </Text>
            </View>

            <View className="space-y-6">
                <View className="flex-row justify-center space-x-4">
                    <TextInput
                        className="border border-gray-300 rounded-xl px-4 py-3 text-center text-2xl font-bold w-full tracking-widest"
                        placeholder="••••"
                        keyboardType="number-pad"
                        maxLength={4}
                        value={otp}
                        onChangeText={setOtp}
                        autoFocus
                    />
                </View>

                <TouchableOpacity
                    className="bg-blue-600 py-4 rounded-xl flex-row justify-center items-center"
                    onPress={handleVerify}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-lg">Verify & Proceed</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => Alert.alert('Info', 'Code sent!')}>
                    <Text className="text-center text-blue-600 font-medium">Resend Code</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
