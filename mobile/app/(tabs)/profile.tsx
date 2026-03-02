import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native'
import { Feather } from '@expo/vector-icons'

const menuItems = [
  { id: '1', icon: 'user', title: 'Personal Information', subtitle: 'Name, email, phone' },
  { id: '2', icon: 'credit-card', title: 'Payment Methods', subtitle: 'Cards, PayPal' },
  { id: '3', icon: 'bell', title: 'Notifications', subtitle: 'Push notifications, email' },
  { id: '4', icon: 'globe', title: 'Language', subtitle: 'English' },
  { id: '5', icon: 'shield', title: 'Privacy & Security', subtitle: 'Password, 2FA' },
  { id: '6', icon: 'help-circle', title: 'Help & Support', subtitle: 'FAQ, contact us' },
]

export default function ProfileScreen() {
  return (
    <ScrollView className="flex-1 bg-background" showsVerticalScrollIndicator={false}>
      <View className="px-4 py-4">
        {/* Profile Header */}
        <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <View className="flex-row items-center">
            <View className="w-16 h-16 bg-primary rounded-full items-center justify-center">
              <Text className="text-2xl font-bold text-white">JD</Text>
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-xl font-bold text-gray-900">John Doe</Text>
              <Text className="text-gray-500">john.doe@email.com</Text>
              <View className="flex-row items-center mt-1">
                <View className="bg-primary/10 px-2 py-0.5 rounded">
                  <Text className="text-xs font-medium text-primary">Premium</Text>
                </View>
                <Text className="text-sm text-gray-400 ml-2">Member since Jan 2026</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Feather name="edit-2" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row mb-6">
          <View className="flex-1 bg-white rounded-2xl p-4 mr-2 shadow-sm border border-gray-100 items-center">
            <Text className="text-2xl font-bold text-primary">5</Text>
            <Text className="text-sm text-gray-500">Bookings</Text>
          </View>
          <View className="flex-1 bg-white rounded-2xl p-4 ml-2 shadow-sm border border-gray-100 items-center">
            <Text className="text-2xl font-bold text-primary">3</Text>
            <Text className="text-sm text-gray-500">Results</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-6">
          {menuItems.map((item, index) => (
            <TouchableOpacity key={item.id}>
              <View className="flex-row items-center p-4">
                <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
                  <Feather name={item.icon as any} size={20} color="#6B7280" />
                </View>
                <View className="flex-1 ml-3">
                  <Text className="font-medium text-gray-900">{item.title}</Text>
                  <Text className="text-sm text-gray-500">{item.subtitle}</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#9CA3AF" />
              </View>
              {index < menuItems.length - 1 && <View className="h-px bg-gray-100 ml-14" />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Notifications Toggle */}
        <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Feather name="bell" size={20} color="#6B7280" />
            <View className="ml-3">
              <Text className="font-medium text-gray-900">Push Notifications</Text>
              <Text className="text-sm text-gray-500">Booking reminders</Text>
            </View>
          </View>
          <Switch value={true} trackColor={{ true: '#0F4C5C' }} />
        </View>

        {/* Sign Out */}
        <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-row items-center justify-center">
          <Feather name="log-out" size={20} color="#EF4444" />
          <Text className="ml-2 font-medium text-critical">Sign Out</Text>
        </TouchableOpacity>

        {/* Version */}
        <Text className="text-center text-gray-400 text-sm mt-6">
          HealthyNomad v1.0.0
        </Text>
      </View>

      <View className="h-8" />
    </ScrollView>
  )
}
