# HealthyNomad - Expo + NativeWind Architecture

## Overview

**HealthyNomad** is a React Native mobile app (via Expo) that enables travelers to discover, book, and manage medical diagnostics worldwide. It follows a "Hotel Tonight" marketplace model with real-time availability and a digital health passport.

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Expo SDK 52+ (React Native) |
| Styling | NativeWind (Tailwind CSS) |
| Navigation | Expo Router (file-based) |
| State Management | Zustand |
| Maps | react-native-maps |
| QR Codes | react-native-qrcode-svg |
| Icons | @expo/vector-icons |
| Animations | react-native-reanimated |

## NativeWind Configuration

```javascript
// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F4C5C',    // Deep Teal
        secondary: '#E36414',  // Burnt Orange
        background: '#F8F9FA', // Soft Grey
        success: '#22C55E',
        warning: '#F59E0B',
        critical: '#EF4444',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
    },
  },
  plugins: [],
}
```

```css
/* app/_layout.tsx */
import { NativeWindProvider } from 'nativewind'

export default function RootLayout() {
  return (
    <NativeWindProvider>
      <Stack />
    </NativeWindProvider>
  )
}
```

## Design System

### Colors (match prototype)

```typescript
// src/constants/colors.ts
export const colors = {
  primary: '#0F4C5C',
  secondary: '#E36414',
  background: '#F8F9FA',
  surface: '#FFFFFF',
  text: '#1F2937',
  textSecondary: '#6B7280',
  success: '#22C55E',
  warning: '#F59E0B',
  critical: '#EF4444',
  border: '#E5E7EB',
}
```

### Typography

- Use system fonts (San Francisco on iOS)
- Tailwind classes: `text-lg font-bold`, `text-base font-medium`, etc.

### Spacing

- Tailwind standard: 4px base unit
- Common: `p-4`, `p-6`, `m-4`, `gap-4`

## Core Features

### 1. Onboarding Flow (5 screens)

| Screen | File | Description |
|--------|------|-------------|
| Problem/Solution | `app/(auth)/onboarding/problem-solution.tsx` | Travel healthcare pain points |
| Education | `app/(auth)/onboarding/education.tsx` | Biomarker science |
| Trust | `app/(auth)/onboarding/trust.tsx` | ISO/JCI certifications |
| Ease of Use | `app/(auth)/onboarding/ease-of-use.tsx` | "Book anywhere" |
| Join/FOMO | `app/(auth)/onboarding/join-fomo.tsx` | Account creation CTA |

### 2. Discovery & Search

- **Home Tab**: Category pills, location selector, today's deals
- **Search**: Query params for filters, results list
- **Map Explore**: `react-native-maps` with custom markers
- **Filters**: Bottom sheet with price range slider

### 3. Clinic & Booking

- **Clinic Detail**: Test list, inclusions, availability
- **Checkout**: "Slide to Confirm" gesture (react-native-gesture-handler)
- **Success**: Confirmation with booking details

### 4. Health Passport

- **My Bookings**: Upcoming/past with QR check-in
- **Digital Health ID**: Full-screen QR display
- **Dashboard**: Biomarker sparklines, health score ring

### 5. Telehealth

- **Video Call UI**: Controls, document preview overlay

## Data Models

```typescript
// src/types/user.ts
export interface User {
  id: string
  name: string
  email: string
  phone: string
  dob: string
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'
  healthScore: number
  avatarUrl?: string
}

// src/types/clinic.ts
export interface Clinic {
  id: string
  name: string
  location: {
    lat: number
    lng: number
    address: string
    city: string
  }
  rating: number
  reviewCount: number
  accreditations: string[]
  amenities: string[]
}

// src/types/medicalTest.ts
export interface MedicalTest {
  id: string
  clinicId: string
  title: string
  category: 'Blood' | 'MRI' | 'Dexa' | 'IV'
  price: number
  originalPrice?: number
  durationMinutes: number
  inclusions: string[]
  nextAvailableSlot: string
}

// src/types/booking.ts
export interface Booking {
  id: string
  testId: string
  clinicId: string
  userId: string
  scheduledAt: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  qrCode: string
}

// src/types/healthResult.ts
export interface HealthResult {
  id: string
  testName: string
  date: string
  location: string
  biomarkers: Biomarker[]
  pdfUrl?: string
}

export interface Biomarker {
  id: string
  name: string
  value: number
  unit: string
  status: 'optimal' | 'warning' | 'critical'
  history: number[]
}
```

## Services Layer

```typescript
// src/services/api.ts
const API_BASE = 'https://api.healthynomad.com/v1'

async function fetchClinics(near: Location): Promise<Clinic[]> {
  const { data } = await fetch(`${API_BASE}/clinics?lat=${near.lat}&lng=${near.lng}`)
  return data
}

async function createBooking(booking: BookingRequest): Promise<Booking> {
  const response = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    body: JSON.stringify(booking),
  })
  return response.json()
}
```

## State Management (Zustand)

```typescript
// src/stores/authStore.ts
import { create } from 'zustand'

interface AuthState {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  signIn: async (email, password) => {
    set({ isLoading: true })
    // API call...
    set({ user: mockUser, isLoading: false })
  },
  signOut: () => set({ user: null }),
}))

// src/stores/bookingStore.ts
import { create } from 'zustand'

interface BookingState {
  bookings: Booking[]
  fetchBookings: () => Promise<void>
  createBooking: (booking: BookingRequest) => Promise<Booking>
}

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: [],
  fetchBookings: async () => {
    const bookings = await api.getBookings()
    set({ bookings })
  },
  createBooking: async (booking) => {
    const newBooking = await api.createBooking(booking)
    set({ bookings: [...get().bookings, newBooking] })
    return newBooking
  },
}))
```

## Navigation (Expo Router)

```
app/
├── (auth)/                    # Unauthenticated routes
│   ├── login.tsx
│   └── onboarding/
│       ├── _layout.tsx        # Onboarding flow config
│       ├── index.tsx          # PageView for 5 screens
│       └── [step].tsx        # Dynamic steps
├── (tabs)/                    # Tab navigator
│   ├── _layout.tsx
│   ├── index.tsx              # Home/Discovery
│   ├── bookings.tsx
│   ├── health.tsx
│   └── profile.tsx
├── clinic/
│   └── [id].tsx               # /clinic/abc123
├── booking/
│   └── [testId].tsx           # /booking/xyz789
├── health-id.tsx
└── telehealth/
    └── [sessionId].tsx
```

## Component Examples

### Clinic Card

```tsx
// src/components/cards/ClinicCard.tsx
import { View, Text, Image } from 'react-native'

interface ClinicCardProps {
  clinic: Clinic
  onPress: () => void
}

export function ClinicCard({ clinic, onPress }: ClinicCardProps) {
  return (
    <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <Image source={{ uri: clinic.imageUrl }} className="w-full h-40 rounded-xl" />
      <View className="mt-3">
        <Text className="text-lg font-semibold text-gray-900">{clinic.name}</Text>
        <Text className="text-sm text-gray-500">{clinic.location.city}</Text>
        <View className="flex-row items-center mt-2">
          <Text className="text-primary font-medium">★ {clinic.rating}</Text>
          <Text className="text-gray-400 text-sm ml-1">({clinic.reviewCount})</Text>
        </View>
      </View>
    </View>
  )
}
```

### Slide to Confirm

```tsx
// src/components/buttons/SlideToConfirm.tsx
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated'

export function SlideToConfirm({ onConfirm }) {
  const translateX = useSharedValue(0)
  const maxSlide = 280 // button width - thumb width

  const gestureHandler = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = Math.min(Math.max(e.translationX, 0), maxSlide)
    })
    .onEnd(() => {
      if (translateX.value > maxSlide - 20) {
        onConfirm()
      }
      translateX.value = withSpring(0)
    })

  return (
    <View className="h-14 bg-gray-200 rounded-full overflow-hidden">
      <Animated.View style={[styles.thumb, { transform: [{ translateX }] }]} />
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View className="flex-1 justify-center items-center">
          <Text className="text-gray-500 font-medium">Slide to confirm booking</Text>
        </Animated.View>
      </PanGestureHandler>
    </View>
  )
}
```

## Dependencies

```json
{
  "dependencies": {
    "expo": "~52.0.0",
    "react": "18.3.1",
    "react-native": "0.76.5",
    "nativewind": "^4.1.0",
    "tailwindcss": "^3.4.0",
    "expo-router": "~4.0.0",
    "zustand": "^5.0.0",
    "react-native-maps": "1.18.0",
    "react-native-qrcode-svg": "^6.3.0",
    "react-native-gesture-handler": "~2.20.0",
    "react-native-reanimated": "~3.16.0",
    "react-native-svg": "15.8.0",
    "react-native-safe-area-context": "4.12.0",
    "react-native-screens": "~4.4.0",
    "@expo/vector-icons": "^14.0.0"
  }
}
```

## Development Phases

1. **Phase 1**: Shell + Onboarding (5 screens, navigation)
2. **Phase 2**: Discovery (Home, Search, Map)
3. **Phase 3**: Booking (Clinic Detail, Checkout)
4. **Phase 4**: Health (Dashboard, Health ID)
5. **Phase 5**: Telehealth (Video UI)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on iOS
npx expo run:ios
```

## File Naming

- Components: `PascalCase.tsx` (e.g., `ClinicCard.tsx`)
- Hooks: `camelCase.ts` (e.g., `useLocation.ts`)
- Types: `camelCase.ts` (e.g., `user.ts`)
- Utils: `camelCase.ts` (e.g., `date.ts`)
