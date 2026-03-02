import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'

const healthScore = 78

const biomarkers = [
  { id: '1', name: 'Vitamin D', value: 42, unit: 'ng/mL', status: 'optimal', range: '30-100' },
  { id: '2', name: 'Testosterone', value: 4.2, unit: 'ng/mL', status: 'warning', range: '3-10' },
  { id: '3', name: 'Ferritin', value: 85, unit: 'ng/mL', unit: 'ng/mL', status: 'optimal', range: '20-200' },
  { id: '4', name: 'Iron', value: 45, unit: 'μg/dL', status: 'critical', range: '60-170' },
]

const recentResults = [
  {
    id: '1',
    testName: 'Male Hormone Panel',
    date: 'Feb 15, 2026',
    location: 'HealthHub Barcelona',
  },
  {
    id: '2',
    testName: 'Vitamin D Blood Test',
    date: 'Jan 20, 2026',
    location: 'MediCare Plus',
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'optimal':
      return 'text-success'
    case 'warning':
      return 'text-warning'
    case 'critical':
      return 'text-critical'
    default:
      return 'text-gray-500'
  }
}

const getStatusBg = (status: string) => {
  switch (status) {
    case 'optimal':
      return 'bg-success/10'
    case 'warning':
      return 'bg-warning/10'
    case 'critical':
      return 'bg-critical/10'
    default:
      return 'bg-gray-100'
  }
}

export default function HealthScreen() {
  return (
    <ScrollView className="flex-1 bg-background" showsVerticalScrollIndicator={false}>
      <View className="px-4 py-4">
        {/* Health Score Card */}
        <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Your Health Score</Text>
          <View className="flex-row items-center justify-center">
            <View className="relative">
              <View className="w-32 h-32 rounded-full border-8 border-success/20 justify-center items-center">
                <Text className="text-4xl font-bold text-success">{healthScore}</Text>
              </View>
            </View>
          </View>
          <Text className="text-center text-gray-500 mt-4">
            Based on your latest test results
          </Text>
        </View>

        {/* Digital Health ID */}
        <TouchableOpacity
          className="bg-primary rounded-2xl p-4 mb-6 flex-row items-center justify-between"
          onPress={() => router.push('/health-id')}
        >
          <View>
            <Text className="text-white font-bold text-lg">Digital Health ID</Text>
            <Text className="text-white/80 text-sm mt-1">Show QR for clinic check-in</Text>
          </View>
          <View className="bg-white/20 p-3 rounded-xl">
            <Feather name="qr-code" size={24} color="white" />
          </View>
        </TouchableOpacity>

        {/* Biomarkers */}
        <Text className="text-lg font-bold text-gray-900 mb-4">Biomarkers</Text>
        <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
          {biomarkers.map((marker, index) => (
            <View key={marker.id}>
              <View className="flex-row items-center justify-between py-3">
                <View>
                  <Text className="font-medium text-gray-900">{marker.name}</Text>
                  <Text className="text-sm text-gray-500">{marker.range} {marker.unit}</Text>
                </View>
                <View className="flex-row items-center">
                  <Text className={`font-bold text-lg ${getStatusColor(marker.status)}`}>
                    {marker.value} {marker.unit}
                  </Text>
                  <View className={`ml-2 w-2 h-2 rounded-full ${getStatusBg(marker.status)}`} />
                </View>
              </View>
              {index < biomarkers.length - 1 && <View className="h-px bg-gray-100" />}
            </View>
          ))}
        </View>

        {/* Recent Results */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-bold text-gray-900">Recent Results</Text>
          <TouchableOpacity>
            <Text className="text-secondary font-medium">See All</Text>
          </TouchableOpacity>
        </View>

        {recentResults.map((result) => (
          <TouchableOpacity
            key={result.id}
            className="bg-white rounded-2xl p-4 mb-3 shadow-sm border border-gray-100 flex-row items-center"
            onPress={() => router.push('/health-id')}
          >
            <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center">
              <Feather name="file-text" size={20} color="#0F4C5C" />
            </View>
            <View className="flex-1 ml-3">
              <Text className="font-medium text-gray-900">{result.testName}</Text>
              <Text className="text-sm text-gray-500">{result.location}</Text>
            </View>
            <Text className="text-sm text-gray-400">{result.date}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View className="h-8" />
    </ScrollView>
  )
}
