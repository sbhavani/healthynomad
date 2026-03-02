import { useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import { mockClinics } from '../../src/data/mockData'

export default function MapExploreScreen() {
  const [selectedClinic, setSelectedClinic] = useState(mockClinics[0])

  return (
    <View className="flex-1 bg-gray-200">
      {/* Header */}
      <View className="bg-white p-4 border-b border-gray-200">
        <View className="flex-row items-center">
          <Feather name="map-pin" size={18} color="#E36414" />
          <Text className="ml-2 font-semibold">Barcelona, Spain</Text>
        </View>
      </View>

      {/* Map Placeholder */}
      <View className="flex-1 justify-center items-center">
        <Feather name="map" size={64} color="#9CA3AF" />
        <Text className="text-gray-500 mt-4">Map View</Text>
      </View>

      {/* Clinic List */}
      <View className="bg-white p-4">
        <Text className="font-bold mb-2">Nearby Clinics</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {mockClinics.map((clinic) => (
            <TouchableOpacity
              key={clinic.id}
              className="bg-gray-50 p-3 rounded-lg mr-2"
              onPress={() => router.push(`/clinic/${clinic.id}`)}
            >
              <Text className="font-medium">{clinic.name}</Text>
              <Text className="text-sm text-gray-500">{clinic.location.city}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  )
}
