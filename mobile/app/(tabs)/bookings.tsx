import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'

const upcomingBookings = [
  {
    id: '1',
    testName: 'Male Hormone Panel',
    clinic: 'MediCare Plus',
    date: 'Mar 5, 2026',
    time: '10:00 AM',
    status: 'confirmed',
  },
]

const pastBookings = [
  {
    id: '2',
    testName: 'Vitamin D Blood Test',
    clinic: 'HealthHub Barcelona',
    date: 'Feb 15, 2026',
    time: '2:00 PM',
    status: 'completed',
  },
]

export default function BookingsScreen() {
  return (
    <ScrollView className="flex-1 bg-background" showsVerticalScrollIndicator={false}>
      <View className="px-4 py-4">
        {/* Segmented Control */}
        <View className="flex-row bg-gray-100 rounded-xl p-1 mb-6">
          <TouchableOpacity className="flex-1 bg-white rounded-lg py-2 items-center shadow-sm">
            <Text className="font-semibold text-primary">Upcoming</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 py-2 items-center">
            <Text className="text-gray-500">Past</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Bookings */}
        <Text className="text-lg font-bold text-gray-900 mb-4">Upcoming</Text>
        {upcomingBookings.map((booking) => (
          <TouchableOpacity
            key={booking.id}
            className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
          >
            <View className="flex-row items-center justify-between mb-3">
              <View className="bg-success/10 px-3 py-1 rounded-full">
                <Text className="text-xs font-semibold text-success uppercase">
                  {booking.status}
                </Text>
              </View>
              <Feather name="more-vertical" size={20} color="#9CA3AF" />
            </View>

            <Text className="text-lg font-semibold text-gray-900 mb-1">
              {booking.testName}
            </Text>
            <Text className="text-sm text-gray-500 mb-3">{booking.clinic}</Text>

            <View className="flex-row items-center">
              <View className="flex-row items-center flex-1">
                <Feather name="calendar" size={16} color="#6B7280" />
                <Text className="ml-2 text-sm text-gray-600">{booking.date}</Text>
              </View>
              <View className="flex-row items-center">
                <Feather name="clock" size={16} color="#6B7280" />
                <Text className="ml-2 text-sm text-gray-600">{booking.time}</Text>
              </View>
            </View>

            {/* QR Code Section */}
            <TouchableOpacity
              className="mt-4 pt-4 border-t border-gray-100"
              onPress={() => router.push('/health-id')}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Feather name="qr-code" size={20} color="#0F4C5C" />
                  <Text className="ml-2 font-medium text-primary">Show QR for check-in</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#0F4C5C" />
              </View>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        {/* Past Bookings */}
        <Text className="text-lg font-bold text-gray-900 mb-4 mt-6">Past</Text>
        {pastBookings.map((booking) => (
          <TouchableOpacity
            key={booking.id}
            className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
          >
            <View className="flex-row items-center justify-between mb-2">
              <View className="bg-gray-100 px-3 py-1 rounded-full">
                <Text className="text-xs font-semibold text-gray-500 uppercase">
                  {booking.status}
                </Text>
              </View>
            </View>

            <Text className="text-lg font-semibold text-gray-900 mb-1">
              {booking.testName}
            </Text>
            <Text className="text-sm text-gray-500 mb-2">{booking.clinic}</Text>

            <View className="flex-row items-center">
              <Feather name="calendar" size={14} color="#9CA3AF" />
              <Text className="ml-1 text-sm text-gray-400">
                {booking.date} at {booking.time}
              </Text>
            </View>

            <TouchableOpacity
              className="mt-3 flex-row items-center"
              onPress={() => router.push('/(tabs)/health')}
            >
              <Text className="text-secondary font-medium">View Results</Text>
              <Feather name="chevron-right" size={16} color="#E36414" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      <View className="h-8" />
    </ScrollView>
  )
}
