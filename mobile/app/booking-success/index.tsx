import { View, Text, TouchableOpacity } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import { mockBookings } from '../../src/data/mockData'

export default function BookingSuccessScreen() {
  const booking = mockBookings[0]

  return (
    <View className="flex-1 bg-background px-6">
      {/* Success Animation */}
      <View className="flex-1 justify-center items-center">
        <View className="w-24 h-24 bg-success/10 rounded-full justify-center items-center mb-6">
          <Feather name="check" size={48} color="#22C55E" />
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</Text>
        <Text className="text-gray-500 text-center mb-8">
          Your appointment has been successfully booked.
        </Text>

        {/* Booking Details Card */}
        <View className="bg-white rounded-2xl p-6 w-full shadow-sm">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-sm text-gray-500">Booking ID</Text>
              <Text className="font-semibold text-gray-900">{booking.id.toUpperCase()}</Text>
            </View>
            <View className="bg-success/10 px-3 py-1 rounded-full">
              <Text className="text-success font-medium text-sm">Confirmed</Text>
            </View>
          </View>

          <View className="border-t border-gray-100 pt-4 mb-4">
            <Text className="font-semibold text-gray-900 text-lg mb-2">{booking.testName}</Text>
            <Text className="text-gray-500">{booking.clinicName}</Text>
          </View>

          <View className="flex-row mb-4">
            <View className="flex-1">
              <Text className="text-sm text-gray-500 mb-1">Date</Text>
              <View className="flex-row items-center">
                <Feather name="calendar" size={16} color="#0F4C5C" />
                <Text className="ml-2 font-medium text-gray-900">
                  {new Date(booking.scheduledAt).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </Text>
              </View>
            </View>
            <View className="flex-1">
              <Text className="text-sm text-gray-500 mb-1">Time</Text>
              <View className="flex-row items-center">
                <Feather name="clock" size={16} color="#0F4C5C" />
                <Text className="ml-2 font-medium text-gray-900">
                  {new Date(booking.scheduledAt).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </Text>
              </View>
            </View>
          </View>

          {/* QR Code */}
          <View className="bg-gray-100 rounded-xl p-4 items-center">
            <View className="bg-white p-2 rounded-lg mb-2">
              <View className="w-32 h-32 bg-gray-800 rounded justify-center items-center">
                <Feather name="qr-code" size={64} color="white" />
              </View>
            </View>
            <Text className="text-sm text-gray-500">Show this QR at the clinic</Text>
          </View>
        </View>

        {/* Actions */}
        <View className="flex-row mt-8 gap-4">
          <TouchableOpacity
            className="flex-1 bg-white border border-primary px-4 py-3 rounded-xl"
            onPress={() => router.push('/health-id')}
          >
            <Text className="text-primary text-center font-semibold">View Health ID</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-1 bg-primary px-4 py-3 rounded-xl"
            onPress={() => router.push('/(tabs)/bookings')}
          >
            <Text className="text-white text-center font-semibold">My Bookings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
