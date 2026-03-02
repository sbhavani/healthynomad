import { useState } from 'react'
import { View, Text, TouchableOpacity, Dimensions } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

export default function TelehealthCallScreen() {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isSpeakerOn, setIsSpeakerOn] = useState(true)

  return (
    <View className="flex-1 bg-gray-900">
      {/* Remote Video (Full Screen) */}
      <View className="flex-1 bg-gray-800 justify-center items-center">
        <View className="w-full h-full justify-center items-center">
          {/* Doctor Avatar Placeholder */}
          <View className="w-32 h-32 bg-gray-700 rounded-full justify-center items-center">
            <Feather name="user" size={64} color="#9CA3AF" />
          </View>
          <Text className="text-white text-xl font-semibold mt-4">Dr. Sarah Johnson</Text>
          <Text className="text-gray-400">General Practitioner</Text>

          {/* Call Status */}
          <View className="flex-row items-center mt-4">
            <View className="w-2 h-2 bg-red-500 rounded-full" />
            <Text className="text-red-400 ml-2">00:05:23</Text>
          </View>
        </View>

        {/* Local Video (Picture in Picture) */}
        <View className="absolute top-20 right-4 w-28 h-40 bg-gray-700 rounded-xl overflow-hidden border-2 border-gray-600">
          {isVideoOn ? (
            <View className="flex-1 justify-center items-center bg-gray-800">
              <Feather name="user" size={32} color="#9CA3AF" />
              <Text className="text-gray-500 text-xs mt-1">You</Text>
            </View>
          ) : (
            <View className="flex-1 justify-center items-center">
              <Feather name="video-off" size={24} color="#EF4444" />
            </View>
          )}
        </View>

        {/* Document Share Toast */}
        <View className="absolute top-20 left-4 bg-white/10 px-4 py-2 rounded-lg flex-row items-center">
          <Feather name="file-text" size={16} color="white" />
          <Text className="text-white text-sm ml-2">Sharing: Blood Test Results</Text>
        </View>
      </View>

      {/* Controls Bar */}
      <View className="bg-gray-900 px-6 py-8">
        {/* Quick Actions */}
        <View className="flex-row justify-center gap-6 mb-8">
          {/* Mute */}
          <TouchableOpacity
            className={`w-14 h-14 rounded-full justify-center items-center ${
              isMuted ? 'bg-red-500' : 'bg-gray-700'
            }`}
            onPress={() => setIsMuted(!isMuted)}
          >
            <Feather name={isMuted ? 'mic-off' : 'mic'} size={24} color="white" />
          </TouchableOpacity>

          {/* Video */}
          <TouchableOpacity
            className={`w-14 h-14 rounded-full justify-center items-center ${
              !isVideoOn ? 'bg-red-500' : 'bg-gray-700'
            }`}
            onPress={() => setIsVideoOn(!isVideoOn)}
          >
            <Feather name={isVideoOn ? 'video' : 'video-off'} size={24} color="white" />
          </TouchableOpacity>

          {/* Speaker */}
          <TouchableOpacity
            className={`w-14 h-14 rounded-full justify-center items-center ${
              isSpeakerOn ? 'bg-gray-700' : 'bg-gray-600'
            }`}
            onPress={() => setIsSpeakerOn(!isSpeakerOn)}
          >
            <Feather name="volume-2" size={24} color="white" />
          </TouchableOpacity>

          {/* End Call */}
          <TouchableOpacity
            className="w-14 h-14 rounded-full bg-red-600 justify-center items-center"
            onPress={() => router.back()}
          >
            <Feather name="phone-off" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Additional Actions */}
        <View className="flex-row justify-center gap-8">
          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-gray-800 rounded-full justify-center items-center">
              <Feather name="file-text" size={20} color="white" />
            </View>
            <Text className="text-gray-400 text-xs mt-1">Share</Text>
          </TouchableOpacity>

          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-gray-800 rounded-full justify-center items-center">
              <Feather name="message-square" size={20} color="white" />
            </View>
            <Text className="text-gray-400 text-xs mt-1">Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-gray-800 rounded-full justify-center items-center">
              <Feather name="more-vertical" size={20} color="white" />
            </View>
            <Text className="text-gray-400 text-xs mt-1">More</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
