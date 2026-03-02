import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { View, Platform } from 'react-native'
import '../global.css'

const GestureHandlerRoot = Platform.OS !== 'web' ? require('react-native-gesture-handler').GestureHandlerRootView : View

export default function RootLayout() {
  const GestureComponent = GestureHandlerRoot
  return (
    <GestureComponent className="flex-1">
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </GestureComponent>
  )
}
