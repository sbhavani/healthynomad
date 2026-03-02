import { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router, useLocalSearchParams } from 'expo-router'
import { mockTests, mockClinics, mockUser } from '../../src/data/mockData'

export default function BookingCheckoutScreen() {
  const { testId } = useLocalSearchParams()
  const test = mockTests.find(t => t.id === testId) || mockTests[0]
  const clinic = mockClinics.find(c => c.id === test.clinicId) || mockClinics[0]

  const [isConfirmed, setIsConfirmed] = useState(false)
  const [patientName, setPatientName] = useState(mockUser.name)
  const [patientEmail, setPatientEmail] = useState(mockUser.email)
  const [patientPhone, setPatientPhone] = useState(mockUser.phone)
  const [selectedDate, setSelectedDate] = useState(test.nextAvailableSlot)

  const handleConfirm = () => {
    setIsConfirmed(true)
    setTimeout(() => {
      router.replace('/booking-success')
    }, 1500)
  }

  const availableSlots = [
    '2026-03-05T10:00:00',
    '2026-03-05T14:00:00',
    '2026-03-06T09:00:00',
    '2026-03-06T11:00:00',
  ]

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="bg-white px-4 py-4 border-b border-gray-100">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="arrow-left" size={24} color="#374151" />
          </TouchableOpacity>
          <Text className="ml-4 text-lg font-bold text-gray-900">Checkout</Text>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Booking Summary */}
        <View className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm">
          <Text className="text-base font-semibold text-gray-900 mb-3">Booking Summary</Text>
          <View className="flex-row">
            <View className="w-16 h-16 bg-gray-200 rounded-xl" />
            <View className="flex-1 ml-3">
              <Text className="font-semibold text-gray-900">{test.title}</Text>
              <Text className="text-sm text-gray-500">{clinic.name}</Text>
              <View className="flex-row items-center mt-1">
                <Feather name="clock" size={14} color="#6B7280" />
                <Text className="ml-1 text-sm text-gray-500">{test.durationMinutes} min</Text>
              </View>
            </View>
            <View>
              <Text className="text-lg font-bold text-primary">${test.price}</Text>
              {test.originalPrice && (
                <Text className="text-sm text-gray-400 line-through">${test.originalPrice}</Text>
              )}
            </View>
          </View>
        </View>

        {/* Patient Details */}
        <View className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm">
          <Text className="text-base font-semibold text-gray-900 mb-3">Patient Details</Text>

          <View className="mb-3">
            <Text className="text-sm text-gray-500 mb-1">Full Name</Text>
            <TextInput
              className="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200"
              value={patientName}
              onChangeText={setPatientName}
              placeholder="Enter your full name"
            />
          </View>

          <View className="mb-3">
            <Text className="text-sm text-gray-500 mb-1">Email</Text>
            <TextInput
              className="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200"
              value={patientEmail}
              onChangeText={setPatientEmail}
              keyboardType="email-address"
              placeholder="your@email.com"
            />
          </View>

          <View className="mb-3">
            <Text className="text-sm text-gray-500 mb-1">Phone</Text>
            <TextInput
              className="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200"
              value={patientPhone}
              onChangeText={setPatientPhone}
              keyboardType="phone-pad"
              placeholder="+1 234 567 890"
            />
          </View>
        </View>

        {/* Select Date/Time */}
        <View className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm">
          <Text className="text-base font-semibold text-gray-900 mb-3">Select Date & Time</Text>

          <View className="flex-row flex-wrap gap-2">
            {availableSlots.map((slot) => (
              <TouchableOpacity
                key={slot}
                className={`px-4 py-3 rounded-xl border ${
                  selectedDate === slot
                    ? 'bg-primary border-primary'
                    : 'bg-white border-gray-200'
                }`}
                onPress={() => setSelectedDate(slot)}
              >
                <Text className={`font-medium ${
                  selectedDate === slot ? 'text-white' : 'text-gray-700'
                }`}>
                  {new Date(slot).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                  })}
                </Text>
                <Text className={`text-sm ${
                  selectedDate === slot ? 'text-white/80' : 'text-gray-500'
                }`}>
                  {new Date(slot).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Payment Method */}
        <View className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm">
          <Text className="text-base font-semibold text-gray-900 mb-3">Payment Method</Text>

          <TouchableOpacity className="flex-row items-center justify-between p-3 border border-gray-200 rounded-lg">
            <View className="flex-row items-center">
              <Feather name="credit-card" size={20} color="#0F4C5C" />
              <Text className="ml-3 font-medium text-gray-700">Credit Card</Text>
            </View>
            <Feather name="check-circle" size={20} color="#0F4C5C" />
          </TouchableOpacity>
        </View>

        {/* Price Breakdown */}
        <View className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm mb-4">
          <Text className="text-base font-semibold text-gray-900 mb-3">Price Details</Text>

          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-600">Test Price</Text>
            <Text className="text-gray-900">${test.price}.00</Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-600">Service Fee</Text>
            <Text className="text-gray-900">$0.00</Text>
          </View>
          <View className="border-t border-gray-100 pt-2 mt-2 flex-row justify-between">
            <Text className="font-semibold text-gray-900">Total</Text>
            <Text className="font-bold text-primary text-lg">${test.price}.00</Text>
          </View>
        </View>

        <View className="h-32" />
      </ScrollView>

      {/* Confirm Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100">
        <Text className="text-center text-gray-500 text-sm mb-3">
          {isConfirmed ? 'Booking Confirmed!' : 'Confirm your booking'}
        </Text>

        <TouchableOpacity
          className={`py-4 rounded-xl ${isConfirmed ? 'bg-success' : 'bg-primary'}`}
          onPress={handleConfirm}
          disabled={isConfirmed}
        >
          <View className="flex-row justify-center items-center">
            {isConfirmed ? (
              <>
                <Feather name="check" size={20} color="white" />
                <Text className="ml-2 text-white font-bold">Confirmed!</Text>
              </>
            ) : (
              <Text className="text-white font-bold">Confirm Booking - ${test.price}</Text>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </View>
  )
}
