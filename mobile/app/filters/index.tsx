import { useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'

const { height } = Dimensions.get('window')

const categories = [
  { id: 'blood', name: 'Blood Tests' },
  { id: 'mri', name: 'MRI' },
  { id: 'dexa', name: 'DEXA Scan' },
  { id: 'iv', name: 'IV Therapy' },
  { id: 'telehealth', name: 'Telehealth' },
]

const accreditations = [
  { id: 'iso', name: 'ISO 9001' },
  { id: 'jci', name: 'JCI' },
  { id: 'cap', name: 'CAP Accredited' },
]

export default function FiltersScreen() {
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedAccreditations, setSelectedAccreditations] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('recommended')

  const toggleCategory = (id: string) => {
    setSelectedCategories(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    )
  }

  const toggleAccreditation = (id: string) => {
    setSelectedAccreditations(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="bg-white px-4 py-4 border-b border-gray-100">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="x" size={24} color="#374151" />
          </TouchableOpacity>
          <Text className="text-lg font-bold text-gray-900">Filters</Text>
          <TouchableOpacity onPress={() => {
            setSelectedCategories([])
            setSelectedAccreditations([])
            setPriceRange([0, 500])
          }}>
            <Text className="text-secondary font-medium">Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Sort By */}
        <View className="p-4 border-b border-gray-100">
          <Text className="text-base font-semibold text-gray-900 mb-3">Sort By</Text>
          <View className="flex-row flex-wrap gap-2">
            {['recommended', 'rating', 'price-low', 'price-high', 'distance'].map((sort) => (
              <TouchableOpacity
                key={sort}
                className={`px-4 py-2 rounded-full ${
                  sortBy === sort ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'
                }`}
                onPress={() => setSortBy(sort)}
              >
                <Text className={`text-sm font-medium ${sortBy === sort ? 'text-white' : 'text-gray-700'}`}>
                  {sort.charAt(0).toUpperCase() + sort.slice(1).replace('-', ' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Price Range */}
        <View className="p-4 border-b border-gray-100">
          <Text className="text-base font-semibold text-gray-900 mb-3">Price Range</Text>
          <View className="flex-row items-center justify-between mb-4">
            <View className="bg-gray-100 px-4 py-2 rounded-lg">
              <Text className="text-gray-600">${priceRange[0]}</Text>
            </View>
            <Feather name="arrow-right" size={20} color="#9CA3AF" />
            <View className="bg-gray-100 px-4 py-2 rounded-lg">
              <Text className="text-gray-600">${priceRange[1]}+</Text>
            </View>
          </View>
          {/* Price Slider Visual */}
          <View className="h-2 bg-gray-200 rounded-full">
            <View
              className="h-2 bg-primary rounded-full absolute left-0"
              style={{ width: `${(priceRange[0] / 500) * 100}%` }}
            />
            <View
              className="h-2 bg-primary rounded-full absolute"
              style={{ left: `${(priceRange[0] / 500) * 100}%`, width: `${((priceRange[1] - priceRange[0]) / 500) * 100}%` }}
            />
          </View>
          <View className="flex-row justify-between mt-2">
            {[0, 100, 200, 300, 400, 500].map((value) => (
              <TouchableOpacity
                key={value}
                onPress={() => {
                  if (value <= priceRange[0]) setPriceRange([value, priceRange[1]])
                  else setPriceRange([priceRange[0], value])
                }}
              >
                <Text className="text-xs text-gray-400">${value}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Categories */}
        <View className="p-4 border-b border-gray-100">
          <Text className="text-base font-semibold text-gray-900 mb-3">Categories</Text>
          <View className="flex-row flex-wrap gap-2">
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                className={`px-4 py-2 rounded-full ${
                  selectedCategories.includes(cat.id) ? 'bg-primary' : 'bg-gray-100'
                }`}
                onPress={() => toggleCategory(cat.id)}
              >
                <Text className={`text-sm font-medium ${
                  selectedCategories.includes(cat.id) ? 'text-white' : 'text-gray-700'
                }`}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Accreditations */}
        <View className="p-4 border-b border-gray-100">
          <Text className="text-base font-semibold text-gray-900 mb-3">Accreditations</Text>
          <View className="flex-row flex-wrap gap-2">
            {accreditations.map((acc) => (
              <TouchableOpacity
                key={acc.id}
                className={`px-4 py-2 rounded-full ${
                  selectedAccreditations.includes(acc.id) ? 'bg-primary' : 'bg-gray-100'
                }`}
                onPress={() => toggleAccreditation(acc.id)}
              >
                <Text className={`text-sm font-medium ${
                  selectedAccreditations.includes(acc.id) ? 'text-white' : 'text-gray-700'
                }`}>
                  {acc.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Availability */}
        <View className="p-4">
          <Text className="text-base font-semibold text-gray-900 mb-3">Availability</Text>
          <View className="flex-row flex-wrap gap-2">
            {['Today', 'Tomorrow', 'This Week'].map((avail) => (
              <TouchableOpacity
                key={avail}
                className="px-4 py-2 rounded-full bg-gray-100"
              >
                <Text className="text-sm font-medium text-gray-700">{avail}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="h-24" />
      </ScrollView>

      {/* Apply Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100">
        <TouchableOpacity
          className="bg-primary py-4 rounded-xl"
          onPress={() => router.back()}
        >
          <Text className="text-white text-center font-bold text-base">
            Show 12 Results
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
