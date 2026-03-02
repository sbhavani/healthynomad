import { View, Text, TouchableOpacity } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import { mockUser } from '../../src/data/mockData'

export default function DigitalHealthIDScreen() {
  return (
    <View className="flex-1 bg-primary">
      {/* Header */}
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="arrow-left" size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-white font-bold text-lg">Digital Health ID</Text>
          <View className="w-8" />
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 bg-background rounded-t-3xl p-6">
        {/* Profile Card */}
        <View className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <View className="flex-row items-center">
            <View className="w-20 h-20 bg-primary rounded-full justify-center items-center">
              <Text className="text-2xl font-bold text-white">
                {mockUser.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-xl font-bold text-gray-900">{mockUser.name}</Text>
              <Text className="text-gray-500">Member since {mockUser.memberSince}</Text>
              <View className="flex-row items-center mt-2">
                <View className="bg-primary/10 px-2 py-1 rounded">
                  <Text className="text-primary font-semibold">Health Score: {mockUser.healthScore}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Personal Info */}
        <View className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <Text className="font-semibold text-gray-900 mb-4">Personal Information</Text>

          <View className="flex-row justify-between py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Feather name="droplet" size={18} color="#E36414" />
              <Text className="ml-3 text-gray-600">Blood Type</Text>
            </View>
            <Text className="font-semibold text-gray-900">{mockUser.bloodType}</Text>
          </View>

          <View className="flex-row justify-between py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Feather name="calendar" size={18} color="#E36414" />
              <Text className="ml-3 text-gray-600">Date of Birth</Text>
            </View>
            <Text className="font-semibold text-gray-900">
              {new Date(mockUser.dob).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </Text>
          </View>

          <View className="flex-row justify-between py-3">
            <View className="flex-row items-center">
              <Feather name="phone" size={18} color="#E36414" />
              <Text className="ml-3 text-gray-600">Emergency Contact</Text>
            </View>
            <Text className="font-semibold text-gray-900">{mockUser.phone}</Text>
          </View>
        </View>

        {/* QR Code Card */}
        <View className="bg-white rounded-2xl p-6 shadow-sm">
          <Text className="font-semibold text-gray-900 mb-4 text-center">Clinic Check-in QR</Text>

          <View className="items-center">
            <View className="bg-white border-2 border-gray-200 p-4 rounded-2xl">
              <View className="w-48 h-48 bg-gray-900 rounded-xl justify-center items-center">
                <View className="flex-row flex-wrap w-40 h-40 justify-between">
                  {Array(64).fill(0).map((_, i) => (
                    <View
                      key={i}
                      className={`w-5 h-5 ${
                        Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'
                      }`}
                    />
                  ))}
                </View>
              </View>
            </View>
            <Text className="mt-4 text-gray-500 text-sm">
              Show this QR code at the clinic reception
            </Text>
          </View>

          <TouchableOpacity className="mt-6 bg-primary py-3 rounded-xl flex-row items-center justify-center">
            <Feather name="share-2" size={18} color="white" />
            <Text className="ml-2 text-white font-semibold">Share Health ID</Text>
          </TouchableOpacity>
        </View>

        {/* Disclaimer */}
        <Text className="text-center text-gray-400 text-xs mt-6">
          This is not a medical document. In case of emergency, always contact local healthcare services.
        </Text>
      </View>
    </View>
  )
}
