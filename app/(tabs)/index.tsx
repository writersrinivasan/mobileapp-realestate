import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors } from '../../constants/Colors';
import { Bell, Search, TrendingUp, DollarSign, Activity } from 'lucide-react-native';
import { MOCK_PROJECTS, fetchProjects, Project } from '../../services/api';

export default function Dashboard() {
    const user = useAuthStore((state) => state.user);
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        fetchProjects().then(setProjects);
    }, []);

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            {/* Header */}
            <View className="px-6 py-4 flex-row justify-between items-center bg-white shadow-sm">
                <View>
                    <Text className="text-gray-500 text-sm">Welcome back,</Text>
                    <Text className="text-xl font-bold text-gray-900">{user?.name || 'Partner'}</Text>
                </View>
                <TouchableOpacity className="p-2 bg-gray-100 rounded-full">
                    <Bell size={24} color={Colors.text} />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 px-4 pt-6" showsVerticalScrollIndicator={false}>
                {/* Stats Cards */}
                <View className="flex-row justify-between mb-6">
                    <View className="bg-blue-600 rounded-2xl p-4 w-[48%] shadow-lg shadow-blue-200">
                        <View className="bg-blue-500/30 w-10 h-10 rounded-full justify-center items-center mb-3">
                            <TrendingUp size={20} color="white" />
                        </View>
                        <Text className="text-blue-100 text-sm">Total Sales</Text>
                        <Text className="text-white text-2xl font-bold">₹ 2.4 Cr</Text>
                    </View>
                    <View className="bg-emerald-500 rounded-2xl p-4 w-[48%] shadow-lg shadow-emerald-200">
                        <View className="bg-emerald-400/30 w-10 h-10 rounded-full justify-center items-center mb-3">
                            <DollarSign size={20} color="white" />
                        </View>
                        <Text className="text-emerald-100 text-sm">Pending Comm.</Text>
                        <Text className="text-white text-2xl font-bold">₹ 1.2 L</Text>
                    </View>
                </View>

                {/* Quick Actions */}
                <Text className="text-lg font-bold text-gray-800 mb-4">Quick Actions</Text>
                <View className="flex-row justify-between mb-8">
                    <QuickAction icon="Map" label="Site Map" />
                    <QuickAction icon="Plus" label="Add Lead" />
                    <QuickAction icon="FileText" label="Brochure" />
                    <QuickAction icon="Phone" label="Support" />
                </View>

                {/* Selling Fast Projects */}
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-lg font-bold text-gray-800">Top Projects</Text>
                    <Text className="text-blue-600 font-medium">View All</Text>
                </View>

                <View className="space-y-4 mb-10">
                    {projects.map((project) => (
                        <View key={project.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <View className="flex-row justify-between">
                                <View>
                                    <Text className="text-lg font-bold text-gray-900">{project.name}</Text>
                                    <Text className="text-gray-500 text-sm">{project.location}</Text>
                                </View>
                                <View className={`px-2 py-1 rounded-md ${project.status === 'Selling Fast' ? 'bg-red-100' : 'bg-blue-100'}`}>
                                    <Text className={`text-xs font-medium ${project.status === 'Selling Fast' ? 'text-red-600' : 'text-blue-600'}`}>{project.status}</Text>
                                </View>
                            </View>
                            <View className="mt-4 flex-row justify-between items-end">
                                <Text className="text-gray-900 font-bold">{project.price}</Text>
                                <Text className="text-gray-500 text-xs">{project.availablePlots} units left</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function QuickAction({ icon, label }: { icon: string, label: string }) {
    // Placeholder icon logic
    return (
        <TouchableOpacity className="items-center w-[22%]">
            <View className="bg-white w-14 h-14 rounded-2xl justify-center items-center shadow-sm border border-gray-100 mb-2">
                <Activity size={24} color={Colors.primary} />
            </View>
            <Text className="text-xs text-gray-600 font-medium text-center">{label}</Text>
        </TouchableOpacity>
    )
}
