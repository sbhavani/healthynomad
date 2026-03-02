import { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router, useLocalSearchParams } from 'expo-router'
import { mockClinics, mockTests } from '../../src/data/mockData'

export default function ClinicDetailScreen() {
  const { id } = useLocalSearchParams()
  const clinic = mockClinics.find(c => c.id === id) || mockClinics[0]
  const tests = mockTests.filter(t => t.clinicId === clinic.id)

  const [selectedTest, setSelectedTest] = useState(tests[0])

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View className="h-56 bg-gray-200">
          <Image
            source={{ uri: clinic.images[0] }}
            className="w-full h-full"
            resizeMode="cover"
          />
          <TouchableOpacity
            className="absolute top-12 left-4 bg-white/90 p-2 rounded-full"
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={24} color="#1F2937" />
          </TouchableOpacity>
          <TouchableOpacity
            className="absolute top-12 right-4 bg-white/90 p-2 rounded-full"
          >
            <Feather name="share-2" size={20} color="#1F2937" />
          </TouchableOpacity>
        </View>

        <View className="px-4 -mt-6 bg-background rounded-t-3xl">
          {/* Clinic Info */}
          <View className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <Text className="text-xl font-bold text-gray-900 mb-1">{clinic.name}</Text>
            <View className="flex-row items-center mb-2">
              <Feather name="map-pin" size={16} color="#6B7280" />
              <Text className="ml-1 text-gray-500">{clinic.location.address}</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Feather name="star" size={18} color="#F59E0B" fill="#F59E0B" />
                <Text className="ml-1 font-bold text-gray-900">{clinic.rating}</Text>
                <Text className="ml-1 text-gray-500">({clinic.reviewCount} reviews)</Text>
              </View>
              <TouchableOpacity className="bg-primary/10 px-3 py-1.5 rounded-lg">
                <Text className="text-primary font-medium text-sm">Directions</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Accreditations */}
          <View className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <Text className="text-base font-semibold text-gray-900 mb-3">Accreditations & Certifications</Text>
            <View className="flex-row flex-wrap gap-2">
              {clinic.accreditations.map((acc) => (
                <View key={acc} className="bg-primary/10 px-3 py-2 rounded-lg flex-row items-center">
                  <Feather name="award" size={16} color="#0F4C5C" />
                  <Text className="ml-2 text-primary font-medium">{acc}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Amenities */}
          <View className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <Text className="text-base font-semibold text-gray-900 mb-3">Amenities</Text>
            <View className="flex-row flex-wrap gap-3">
              {clinic.amenities.map((amenity, index) => (
                <View key={index} className="flex-row items-center">
                  <Feather name="check-circle" size={16} color="#22C55E" />
                  <Text className="ml-2 text-gray-600">{amenity}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Tests */}
          <Text className="text-lg font-bold text-gray-900 mb-3">Available Tests</Text>
          {tests.map((test) => (
            <TouchableOpacity
              key={test.id}
              className={`bg-white rounded-2xl p-4 shadow-sm mb-3 ${
                selectedTest.id === test.id ? 'border-2 border-primary' : ''
              }`}
              onPress={() => setSelectedTest(test)}
            >
              <View className="flex-row justify-between items-start">
                <View className="flex-1">
                  <View className="flex-row items-center gap-2 mb-1">
                    <View className="bg-secondary/10 px-2 py-0.5 rounded">
                      <Text className="text-xs font-medium text-secondary">{test.category}</Text>
                    </View>
                    <Text className="text-sm text-gray-500">{test.durationMinutes} min</Text>
                  </View>
                  <Text className="text-base font-semibold text-gray-900">{test.title}</Text>
                  <Text className="text-sm text-gray-500 mt-1">{test.description}</Text>

                  {/* Inclusions */}
                  <View className="flex-row flex-wrap gap-1 mt-2">
                    {test.inclusions.slice(0, 3).map((item, i) => (
                      <View key={i} className="bg-gray-100 px-2 py-0.5 rounded">
                        <Text className="text-xs text-gray-600">{item}</Text>
                      </View>
                    ))}
                    {test.inclusions.length > 3 && (
                      <Text className="text-xs text-gray-400">+{test.inclusions.length - 3} more</Text>
                    )}
                  </View>
                </View>
                <View className="ml-4 items-end">
                  <View className="flex-row items-center">
                    <Text className="text-lg font-bold text-primary">${test.price}</Text>
                    {test.originalPrice && (
                      <Text className="ml-2 text-sm text-gray-400 line-through">${test.originalPrice}</Text>
                    )}
                  </View>
                </View>
              </View>

              {/* Availability */}
              <View className="mt-3 pt-3 border-t border-gray-100 flex-row items-center">
                <Feather name="clock" size={14} color="#22C55E" />
                <Text className="ml-2 text-sm text-success font-medium">
                  Next available: {new Date(test.nextAvailableSlot).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                  })}
                </Text>
              </View>
            </TouchableOpacity>
          ))}

          {/* Description */}
          <View className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <Text className="text-base font-semibold text-gray-900 mb-2">About</Text>
            <Text className="text-gray-600 leading-relaxed">{clinic.description}</Text>
          </View>

          <View className="h-24" />
        </View>
      </ScrollView>

      {/* Book Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100">
        <View className="flex-row items-center justify-between mb-3">
          <View>
            <Text className="text-sm text-gray-500">Total Price</Text>
            <View className="flex-row items-center">
              <Text className="text-2xl font-bold text-primary">${selectedTest.price}</Text>
              {selectedTest.originalPrice && (
                <Text className="ml-2 text-base text-gray-400 line-through">${selectedTest.originalPrice}</Text>
              )}
            </View>
          </View>
          <TouchableOpacity
            className="bg-secondary px-6 py-3 rounded-xl"
            onPress={() => router.push(`/booking/${selectedTest.id}`)}
          >
            <Text className="text-white font-bold">Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
