# 🎬 CineBook - Movie Ticket Booking App

A complete React Native mobile application built with **Expo**, featuring a dark-themed movie booking experience with Netflix-style red accents (`#E50914`).

## 📱 Screenshots & Screens

The app implements all 8 screens from the Figma design:

| # | Screen | Description |
|---|--------|-------------|
| 1 | **Splash Screen** | Animated CineBook logo with loading bar |
| 2 | **Home Screen** | Location header, search, banner carousel, Now Showing & Coming Soon |
| 3 | **Movie Details** | Banner, rating, genres, description, cast list, Book Tickets CTA |
| 4 | **Theatre & Showtime** | Date tabs, theatre cards with showtime chips |
| 5 | **Seat Selection** | Interactive seat grid with available/selected/booked states |
| 6 | **Payment** | Booking summary, payment methods (UPI, Card, etc.), Pay Now |
| 7 | **Booking Confirmation** | Animated green checkmark, booking details, Download/Done |
| 8 | **My Bookings** | Upcoming/Previous tabs, ticket cards with QR codes |

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **Expo Go** app on your phone (iOS/Android) for testing

### Installation

```bash
# 1. Navigate to the project directory
cd movie-booking-app

# 2. Install dependencies
npm install

# 3. Start the Expo development server
npx expo start

# 4. Scan the QR code with:
#    - iOS: Camera app → scan QR → opens in Expo Go
#    - Android: Expo Go app → scan QR code
```

### Running on Specific Platforms

```bash
# iOS Simulator (macOS only)
npx expo start --ios

# Android Emulator
npx expo start --android

# Web Browser
npx expo start --web
```

## 📂 Project Structure

```
movie-booking-app/
├── App.tsx                          # Entry point
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── babel.config.js                  # Babel config
├── assets/                          # Static assets
└── src/
    ├── components/                  # Reusable UI components
    │   ├── PrimaryButton.tsx        # Red CTA button (filled/outlined)
    │   ├── MovieCard.tsx            # Movie poster card with rating
    │   ├── SectionHeader.tsx        # "Now Showing" headers with "See All"
    │   ├── GenreChip.tsx            # Genre tag chips
    │   ├── ShowtimeChip.tsx         # Selectable showtime buttons
    │   ├── SeatTile.tsx             # Interactive seat cell
    │   ├── ScreenHeader.tsx         # Back arrow navigation header
    │   └── QRCode.tsx               # SVG QR code generator
    ├── screens/                     # All app screens
    │   ├── SplashScreen.tsx         # 1. Launch screen
    │   ├── HomeScreen.tsx           # 2. Main movie listings
    │   ├── MovieDetailsScreen.tsx   # 3. Movie info + Book Tickets
    │   ├── TheatreSelectionScreen.tsx # 4. Date + theatre + showtime
    │   ├── SeatSelectionScreen.tsx   # 5. Interactive seat grid
    │   ├── PaymentScreen.tsx        # 6. Payment method selection
    │   ├── BookingConfirmationScreen.tsx # 7. Success + summary
    │   ├── BookingsScreen.tsx       # 8. My Bookings + QR tickets
    │   ├── MoviesScreen.tsx         # All movies grid (tab)
    │   └── ProfileScreen.tsx        # User profile (tab)
    ├── navigation/                  # React Navigation setup
    │   ├── AppNavigator.tsx         # Root stack navigator
    │   └── BottomTabNavigator.tsx   # Bottom tabs (Home/Movies/Bookings/Profile)
    ├── context/                     # State management
    │   └── BookingContext.tsx        # Global booking state (useContext + useReducer)
    ├── services/                    # Data layer
    │   └── mockData.ts              # Mock movies, theatres, seats, bookings
    ├── types/                       # TypeScript definitions
    │   └── index.ts                 # All app types & navigation params
    └── utils/                       # Utilities
        └── theme.ts                 # Colors, fonts, sizes, shadows
```

## 🎨 Design System

### Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#E50914` | CTA buttons, active tabs, selected items |
| `background` | `#0F0F0F` | Screen backgrounds |
| `card` | `#1C1C1C` | Cards, bottom bar |
| `textPrimary` | `#FFFFFF` | Headings, primary text |
| `textSecondary` | `#B3B3B3` | Subtitles, meta text |
| `accent` | `#FFC107` | Star ratings |
| `success` | `#4CAF50` | Confirmation checkmark |

### Typography
- **Heading**: 24-32px Bold
- **Subheading**: 18-20px SemiBold
- **Body**: 14-16px Regular
- **Caption**: 12px Regular

### Spacing
- 8pt grid system
- Screen padding: 16px
- Border radius: 8-16px

## 🧩 Key Components

### PrimaryButton
```tsx
<PrimaryButton
  title="Book Tickets"
  onPress={handleBook}
  variant="filled"    // or "outlined"
  loading={false}
  disabled={false}
/>
```

### MovieCard
```tsx
<MovieCard
  movie={movieData}
  onPress={() => navigate('MovieDetails')}
  size="small"   // or "medium"
/>
```

### SeatTile
```tsx
<SeatTile
  number={7}
  status="available"  // "selected" | "booked"
  onPress={handleSelect}
/>
```

## 🔧 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Expo** ~52 | React Native framework |
| **React Navigation** 7 | Stack + Bottom Tab navigation |
| **React Native SVG** | QR code rendering |
| **Expo Linear Gradient** | Gradient overlays |
| **TypeScript** | Type safety |
| **Context API** | State management |

## 📋 Navigation Flow

```
Splash Screen
    └──→ Home (Tab)
          ├──→ Movie Details
          │     └──→ Theatre & Showtime Selection
          │           └──→ Seat Selection
          │                 └──→ Payment
          │                       └──→ Booking Confirmation
          │                             └──→ Home (reset)
          ├──→ Movies (Tab)
          │     └──→ Movie Details → ...
          ├──→ Bookings (Tab)
          └──→ Profile (Tab)
```

## 📝 Notes

- **Mock Data**: All movie data, theatres, and bookings use mock data from `src/services/mockData.ts`
- **No Backend**: This is a frontend-only implementation. Payment is simulated with a 1.5s delay.
- **Images**: Movie posters use TMDB image URLs. In production, replace with your own CDN/assets.
- **QR Codes**: Generated deterministically from booking IDs using SVG patterns.
- **Responsive**: Uses `Dimensions` API and flexible layouts for different screen sizes.

## 📄 License

This project is for educational/demonstration purposes.
