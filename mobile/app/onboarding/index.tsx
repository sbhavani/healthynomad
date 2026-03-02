import { useState, useRef } from 'react'
import { View, Text, Dimensions, Image, TouchableOpacity, FlatList } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width } = Dimensions.get('window')

const onboardingSteps = [
  {
    id: '1',
    title: 'Healthcare When You Need It',
    description: 'Find and book diagnostic tests, blood work, and health scans anywhere in the world.',
    icon: 'heart-pulse',
    color: '#0F4C5C',
  },
  {
    id: '2',
    title: 'Track Your Biomarkers',
    description: 'Understand your health with comprehensive blood tests and biomarker tracking.',
    icon: 'activity',
    color: '#0F4C5C',
  },
  {
    id: '3',
    title: 'Trusted Clinics, Verified',
    description: 'We partner with ISO and JCI accredited facilities to ensure quality care.',
    icon: 'shield-check',
    color: '#0F4C5C',
  },
  {
    id: '4',
    title: 'Book in Minutes',
    description: 'Real-time availability, instant booking, and digital health passports.',
    icon: 'calendar',
    color: '#0F4C5C',
  },
  {
    id: '5',
    title: 'Join 10,000+ Travelers',
    description: 'Start tracking your health on the go. Your health passport travels with you.',
    icon: 'users',
    color: '#E36414',
  },
]

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const flatListRef = useRef<FlatList>(null)

  const handleNext = () => {
    if (currentIndex < onboardingSteps.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 })
      setCurrentIndex(currentIndex + 1)
    } else {
      router.replace('/(tabs)')
    }
  }

  const handleSkip = () => {
    router.replace('/(tabs)')
  }

  const renderItem = ({ item }: { item: typeof onboardingSteps[0] }) => (
    <View className="w-full px-8 justify-center" style={{ height: height * 0.7 }}>
      <View
        className="w-32 h-32 rounded-full justify-center items-center mb-8 mx-auto"
        style={{ backgroundColor: item.color + '15' }}
      >
        <Feather name={item.icon as any} size={64} color={item.color} />
      </View>
      <Text className="text-3xl font-bold text-gray-900 text-center mb-4">
        {item.title}
      </Text>
      <Text className="text-lg text-gray-500 text-center leading-relaxed">
        {item.description}
      </Text>
    </View>
  )

  return (
    <View className="flex-1 bg-white">
      {/* Skip Button */}
      <View className="pt-16 px-6">
        <TouchableOpacity onPress={handleSkip} className="self-end">
          <Text className="text-gray-400 font-medium">Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <FlatList
        ref={flatListRef}
        data={onboardingSteps}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width)
          setCurrentIndex(index)
        }}
        className="flex-1"
      />

      {/* Pagination & CTA */}
      <View className="px-6 pb-12">
        {/* Dots */}
        <View className="flex-row justify-center mb-8">
          {onboardingSteps.map((_, index) => (
            <View
              key={index}
              className={`w-2 h-2 rounded-full mx-1 ${
                index === currentIndex ? 'bg-primary w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity
          className="bg-primary py-4 rounded-2xl"
          onPress={handleNext}
        >
          <Text className="text-white text-center font-bold text-lg">
            {currentIndex === onboardingSteps.length - 1 ? 'Get Started' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
