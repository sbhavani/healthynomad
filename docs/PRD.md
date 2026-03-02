# HealthyNomad - Product Requirements Document

## 1. Executive Summary

**HealthyNomad** is a mobile marketplace for on-demand medical diagnostics (blood tests, MRI, DEXA scans, IV therapy) designed for travelers, digital nomads, and anyone needing healthcare while away from home.

Following a "Hotel Tonight" model, the app enables users to discover nearby clinics, book appointments in real-time, and securely store their health results in a digital "Health Passport."

## 2. Target Users

| Segment | Description |
|---------|-------------|
| Digital Nomads | Remote workers traveling long-term who need routine health monitoring |
| Business Travelers | Frequent flyers needing quick diagnostic access abroad |
| Expatriates | People living abroad without local healthcare coverage |
| Wellness Tourists | Travelers seeking health checkups as part of their trip |

## 3. Core Value Propositions

1. **Discoverability** - Find accredited clinics and diagnostic services anywhere in the world
2. **Instant Booking** - Real-time availability for same-day or next-day appointments
3. **Transparent Pricing** - Clear pricing with no hidden fees, including comparison with original prices
4. **Health Passport** - Digital storage of all medical results with trend visualization
5. **Telehealth Follow-up** - Video consultations with physicians to discuss results

## 4. User Journeys

### Journey 1: Onboarding & Trust Building
```
Problem → Education → Trust → Ease of Use → Join/FOMO
```
- Educate users on the importance of biomarker tracking
- Establish trust through accreditation displays (ISO, JCI)
- Demonstrate ease of booking anywhere

### Journey 2: Discovery & Booking
```
Home → Search Results / Map → Clinic Detail → Checkout → Confirmation
```
- Search for specific tests (e.g., "Male Hormone Panel")
- View clinic details, ratings, and availability
- Complete booking with "Slide to Confirm" interaction

### Journey 3: Clinical Check-in & Results
```
My Bookings → Digital Health ID (QR) → Health Dashboard
```
- Use QR code for clinic check-in
- View analyzed health results with biomarker trends
- Track health score over time

### Journey 4: Expert Review
```
Health Dashboard → Telehealth Call
```
- Connect with a physician via video to discuss results
- Share documents during the call

## 5. Screen Inventory

### 5.1 Onboarding Flow

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| `problem-solution` | Highlight travel healthcare pain points | Hero image, pain point list, CTA |
| `education` | Explain biomarker science | Infographic, key metrics |
| `trust` | Showcase certifications | ISO/JCI badges, security assurances |
| `ease-of-use` | Visualize booking process | Step-by-step flow mockup |
| `join-fomo` | Account creation CTA | Email input, social proof |

### 5.2 Discovery & Core

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| `home` | Main hub | Location selector, category pills, deals carousel |
| `search-results` | List of matching clinics | Filter toggle, sort options, clinic cards |
| `map-explore` | Geospatial view | Map with price pins, quick-view cards |
| `filters-modal` | Advanced filtering | Price range slider, accreditation checkboxes |
| `clinic-detail` | Clinic deep dive | Test list, inclusions, trust badges, availability |

### 5.3 Booking & Payments

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| `booking-checkout` | Finalize booking | Patient details, time slot, payment |
| `booking-success` | Confirmation | QR code, booking details, next steps |
| `my-bookings` | Appointment management | Upcoming/past tabs, QR check-in |

### 5.4 Health Management

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| `health-dashboard` | Results overview | Health score ring, biomarker cards, sparklines |
| `result-detail` | Individual result view | Full biomarker breakdown, PDF viewer |
| `digital-health-id` | QR check-in pass | Large QR, blood type, DOB |

### 5.5 Telehealth

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| `telehealth-call` | Video consultation | Video feed, controls, document share |

### 5.6 Profile

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| `profile-settings` | Account management | Personal info, payment methods, notifications |

## 6. Data Models

### User
```typescript
interface User {
  id: string
  name: string
  email: string
  phone: string
  dob: string
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'
  healthScore: number  // 0-100
  avatarUrl?: string
  memberSince: string
}
```

### Clinic
```typescript
interface Clinic {
  id: string
  name: string
  location: {
    lat: number
    lng: number
    address: string
    city: string
    country: string
  }
  rating: number
  reviewCount: number
  accreditations: string[]  // ['ISO 9001', 'JCI']
  amenities: string[]  // ['English Staff', 'Free Wi-Fi']
  images: string[]
}
```

### MedicalTest
```typescript
interface MedicalTest {
  id: string
  clinicId: string
  title: string
  category: 'Blood' | 'MRI' | 'Dexa' | 'IV' | 'Telehealth'
  price: number
  originalPrice?: number
  durationMinutes: number
  inclusions: string[]
  description: string
  nextAvailableSlot: string  // ISO date
}
```

### Booking
```typescript
interface Booking {
  id: string
  testId: string
  clinicId: string
  userId: string
  scheduledAt: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  qrCode: string
  totalPrice: number
}
```

### HealthResult
```typescript
interface HealthResult {
  id: string
  testName: string
  date: string
  location: string
  biomarkers: Biomarker[]
  pdfUrl?: string
}

interface Biomarker {
  id: string
  name: string
  value: number
  unit: string
  status: 'optimal' | 'warning' | 'critical'
  range: string  // e.g., "30-100 ng/mL"
  history: number[]  // For sparkline
}
```

## 7. Technical Architecture

### Stack
- **Framework**: Expo SDK 55 (React Native)
- **Styling**: NativeWind (Tailwind CSS)
- **Navigation**: Expo Router (file-based)
- **State**: Zustand
- **Maps**: react-native-maps
- **QR Codes**: react-native-qrcode-svg

### Project Structure
```
mobile/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Home/Discover
│   │   ├── bookings.tsx  # My Bookings
│   │   ├── health.tsx    # Health Dashboard
│   │   └── profile.tsx   # Profile
│   └── _layout.tsx        # Root layout
├── src/
│   ├── components/       # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   ├── services/        # API and business logic
│   ├── stores/          # Zustand state stores
│   ├── types/           # TypeScript interfaces
│   └── constants/       # Colors, config
└── ios/, android/       # Native projects
```

## 8. Design System

### Colors
| Name | Hex | Usage |
|------|-----|-------|
| Primary | `#0F4C5C` | Deep Teal - Headers, buttons, accents |
| Secondary | `#E36414` | Burnt Orange - CTAs, highlights |
| Background | `#F8F9FA` | Soft Grey - Page backgrounds |
| Success | `#22C55E` | Green - Optimal status |
| Warning | `#F59E0B` | Amber - Warning status |
| Critical | `#EF4444` | Red - Critical status |

### Typography
- Headings: SF Pro Display (Bold)
- Body: SF Pro Text (Regular/Medium)
- Use Tailwind classes: `text-lg font-bold`, `text-base font-medium`

### Spacing
- Base unit: 4px
- Common: `p-4`, `p-6`, `m-4`, `gap-4`
- Border radius: `rounded-xl` (12px), `rounded-2xl` (16px)

## 9. Feature Priorities

### Phase 1 (MVP)
- [x] Onboarding flow (5 screens)
- [x] Home discovery with categories
- [x] Search results list
- [x] Clinic detail view
- [x] Booking checkout with slide-to-confirm
- [x] My bookings list
- [x] Tab navigation

### Phase 2
- [ ] Map exploration with clinic pins
- [ ] Filter modal (price, accreditation)
- [ ] Digital Health ID with QR
- [ ] Health dashboard with biomarkers
- [ ] Profile settings

### Phase 3
- [ ] Telehealth video call UI
- [ ] Result detail view with sparklines
- [ ] Health score ring animation
- [ ] Push notifications

## 10. Non-Functional Requirements

### Performance
- App launch < 2 seconds
- Screen transitions < 300ms
- Bundle size < 2MB initial

### Accessibility
- VoiceOver/TalkBack support
- Minimum touch target 44x44pt
- Color contrast WCAG AA

### Security
- HIPAA-compliant data handling
- Encrypted local storage for health data
- Secure authentication flow

## 11. Success Metrics

| Metric | Target |
|--------|--------|
| User Activation Rate | > 60% complete onboarding |
| Booking Completion Rate | > 40% reach checkout |
| Health Passport Adoption | > 50% view results |
| User Retention (30-day) | > 35% |
| App Store Rating | > 4.5 stars |

## 12. Competitive Landscape

| Competitor | Strengths | Weaknesses |
|------------|-----------|------------|
| HotelTonight (model) | Simple UX, great deals | Not health-focused |
| ZocDoc | Large provider network | US only, complex UI |
| Docplanner | Wide availability | Limited to booking only |
| **HealthyNomad** | Travel-focused, Health Passport | New entrant |

## 13. Future Considerations

- **Multi-language Support**: Expand beyond English
- **Insurance Integration**: Accept travel insurance claims
- **Pharmacy Delivery**: Partner for prescription delivery
- **Family Accounts**: Manage family members' health
- **Corporate Accounts**: Business travel health programs
- **AI Insights**: Personalized health recommendations based on biomarkers

---

*Document Version: 1.0*
*Last Updated: March 2026*
