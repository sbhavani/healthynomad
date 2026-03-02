# HealthyNomad - Expo App File Structure

```
HealthyNomad/
├── app/                          # Expo Router (file-based routing)
│   ├── _layout.tsx              # Root layout with providers
│   ├── (auth)/
│   │   ├── _layout.tsx         # Auth stack layout
│   │   ├── login.tsx
│   │   └── onboarding/
│   │       ├── _layout.tsx
│   │       ├── index.tsx       # Onboarding container
│   │       ├── problem-solution.tsx
│   │       ├── education.tsx
│   │       ├── trust.tsx
│   │       ├── ease-of-use.tsx
│   │       └── join-fomo.tsx
│   ├── (tabs)/                  # Tab navigator
│   │   ├── _layout.tsx
│   │   ├── index.tsx           # Home/Discovery tab
│   │   ├── bookings.tsx        # My Bookings tab
│   │   ├── health.tsx          # Health Dashboard tab
│   │   └── profile.tsx         # Profile tab
│   ├── clinic/
│   │   └── [id].tsx            # Clinic detail
│   ├── booking/
│   │   └── [testId].tsx        # Booking checkout
│   ├── booking-success/
│   │   └── [bookingId].tsx
│   ├── health-id.tsx            # Digital Health ID
│   ├── telehealth/
│   │   └── [sessionId].tsx
│   └── search.tsx               # Search results
├── src/
│   ├── components/
│   │   ├── ui/                  # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── BottomSheet.tsx
│   │   ├── buttons/
│   │   │   ├── PrimaryButton.tsx
│   │   │   ├── SecondaryButton.tsx
│   │   │   └── SlideToConfirm.tsx
│   │   ├── cards/
│   │   │   ├── ClinicCard.tsx
│   │   │   ├── TestCard.tsx
│   │   │   ├── BookingCard.tsx
│   │   │   ├── BiomarkerCard.tsx
│   │   │   └── DealCard.tsx
│   │   ├── search/
│   │   │   ├── SearchBar.tsx
│   │   │   ├── FilterChip.tsx
│   │   │   └── FilterBottomSheet.tsx
│   │   ├── map/
│   │   │   ├── ClinicMap.tsx
│   │   │   └── ClinicMapPin.tsx
│   │   └── health/
│   │       ├── Sparkline.tsx
│   │       ├── HealthScoreRing.tsx
│   │       └── QRCodeDisplay.tsx
│   ├── hooks/
│   │   ├── useLocation.ts
│   │   ├── useAuth.ts
│   │   ├── useBookings.ts
│   │   └── useHealthResults.ts
│   ├── services/
│   │   ├── api.ts              # API client
│   │   ├── auth.ts              # Auth service
│   │   ├── bookings.ts         # Booking service
│   │   ├── location.ts         # Location service
│   │   └── healthPassport.ts   # Health records
│   ├── stores/                  # Zustand state management
│   │   ├── authStore.ts
│   │   ├── bookingStore.ts
│   │   └── healthStore.ts
│   ├── types/
│   │   ├── user.ts
│   │   ├── clinic.ts
│   │   ├── medicalTest.ts
│   │   ├── booking.ts
│   │   ├── healthResult.ts
│   │   └── biomarker.ts
│   ├── constants/
│   │   ├── colors.ts           # Theme colors
│   │   └── config.ts
│   └── utils/
│       ├── date.ts
│       ├── currency.ts
│       └── qrcode.ts
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── babel.config.js
├── tailwind.config.js          # NativeWind config
├── app.json
├── package.json
└── tsconfig.json
```

## Architecture Overview

### Stack
- **Framework**: Expo SDK 52+ (React Native)
- **Styling**: NativeWind (Tailwind CSS for RN)
- **Navigation**: Expo Router (file-based)
- **State**: Zustand
- **Maps**: react-native-maps
- **QR Codes**: react-native-qrcode-svg

### Routing (Expo Router)

```
app/
├── (auth)/              # Auth stack (unauthenticated)
│   └── onboarding/
├── (tabs)/              # Tab navigator (main app)
│   ├── index.tsx        # Home
│   ├── bookings.tsx     # Bookings
│   ├── health.tsx       # Health
│   └── profile.tsx      # Profile
├── clinic/[id].tsx      # Clinic detail (push)
├── booking/[testId].tsx # Checkout (modal)
└── health-id.tsx        # Health ID (push)
```

### State Management (Zustand)

```typescript
// stores/authStore.ts
import { create } from 'zustand'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email) => { /* ... */ },
  logout: () => set({ user: null, isAuthenticated: false }),
}))
```

### Component Patterns

```typescript
// components/ui/Button.tsx
import { Button as RNButton } from 'react-native'
import { cn } from '@/utils/cn'  // className merger

interface ButtonProps extends RNButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
}

export function Button({ variant = 'primary', className, ...props }) {
  return (
    <RNButton
      className={cn(
        'px-4 py-3 rounded-xl font-semibold',
        variant === 'primary' && 'bg-primary text-white',
        variant === 'secondary' && 'bg-secondary text-white',
        className
      )}
      {...props}
    />
  )
}
```
