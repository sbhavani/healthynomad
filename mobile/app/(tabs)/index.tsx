import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'

const categories = [
  { id: 'blood', name: 'Blood Tests', icon: 'droplet' },
  { id: 'mri', name: 'MRI', icon: 'activity' },
  { id: 'dexa', name: 'DEXA Scan', icon: 'grid' },
  { id: 'iv', name: 'IV Therapy', icon: 'clock' },
  { id: 'telehealth', name: 'Telehealth', icon: 'video' },
]

const deals = [
  {
    id: '1',
    testId: '1',
    clinicId: '1',
    title: 'Male Hormone Panel',
    clinic: 'MediCare Plus',
    location: 'Barcelona, Spain',
    price: 149,
    originalPrice: 220,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: '2',
    testId: '2',
    clinicId: '1',
    title: 'Full Body MRI',
    clinic: 'Diagnostic Center',
    location: 'Barcelona, Spain',
    price: 399,
    originalPrice: 550,
    rating: 4.9,
    reviews: 89,
  },
]

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-background" showsVerticalScrollIndicator={false}>
      {/* Location Selector */}
      <View className="px-4 py-3 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Feather name="map-pin" size={16} color="#E36414" />
          <Text className="ml-2 text-base font-medium text-gray-800">Barcelona, Spain</Text>
          <Feather name="chevron-down" size={16} color="#6B7280" />
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity
            className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
            onPress={() => router.push('/filters')}
          >
            <Feather name="sliders" size={20} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm">
            <Feather name="bell" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View className="px-4 py-2">
        <TouchableOpacity
          className="bg-white rounded-xl flex-row items-center px-4 py-3 shadow-sm border border-gray-100"
          onPress={() => router.push('/filters')}
        >
          <Feather name="search" size={20} color="#9CA3AF" />
          <Text className="ml-3 flex-1 text-base text-gray-400">Search tests, clinics...</Text>
        </TouchableOpacity>
      </View>

      {/* Map Toggle */}
      <View className="px-4 pb-2">
        <TouchableOpacity
          className="bg-primary/10 rounded-xl p-3 flex-row items-center justify-center"
          onPress={() => router.push('/map')}
        >
          <Feather name="map" size={20} color="#0F4C5C" />
          <Text className="ml-2 text-primary font-medium">Explore on Map</Text>
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View className="py-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              className="bg-white rounded-2xl px-5 py-4 mr-3 items-center shadow-sm border border-gray-100 w-24"
              onPress={() => router.push('/filters')}
            >
              <View className="w-12 h-12 bg-primary/10 rounded-full items-center justify-center mb-2">
                <Feather name={category.icon as any} size={24} color="#0F4C5C" />
              </View>
              <Text className="text-xs font-medium text-gray-700 text-center">
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Today's Deals */}
      <View className="px-4 py-2">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-gray-900">Today's Deals</Text>
          <TouchableOpacity onPress={() => router.push('/filters')}>
            <Text className="text-secondary font-medium">See All</Text>
          </TouchableOpacity>
        </View>

        {deals.map((deal) => (
          <TouchableOpacity
            key={deal.id}
            className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
            onPress={() => router.push(`/clinic/${deal.clinicId}`)}
          >
            <View className="flex-row">
              <View className="w-24 h-24 bg-gray-200 rounded-xl" />
              <View className="flex-1 ml-4 justify-between">
                <View>
                  <Text className="text-lg font-semibold text-gray-900">{deal.title}</Text>
                  <Text className="text-sm text-gray-500">{deal.clinic}</Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <Feather name="star" size={14} color="#F59E0B" fill="#F59E0B" />
                    <Text className="ml-1 text-sm font-medium">{deal.rating}</Text>
                    <Text className="text-sm text-gray-400"> ({deal.reviews})</Text>
                  </View>
                  <View className="flex-row items-center">
                    <Text className="text-lg font-bold text-primary">${deal.price}</Text>
                    <Text className="text-sm text-gray-400 line-through ml-2">
                      ${deal.originalPrice}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <View className="flex-row items-center mt-3">
              <Feather name="map-pin" size={14} color="#9CA3AF" />
              <Text className="ml-1 text-sm text-gray-500">{deal.location}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bottom Padding */}
      <View className="h-8" />
    </ScrollView>
  )
}
