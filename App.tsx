/**
 * CineBook - Movie Ticket Booking App
 * 
 * A complete React Native (Expo) movie booking application
 * featuring dark theme UI with Netflix-style red accents.
 * 
 * Features:
 * - Splash screen with animated logo
 * - Home screen with movie listings and search
 * - Movie details with cast and trailers
 * - Theatre & showtime selection
 * - Interactive seat selection grid
 * - Payment screen (UI only)
 * - Booking confirmation with success animation
 * - My Bookings with QR code tickets
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BookingProvider } from './src/context/BookingContext';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/utils/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <BookingProvider>
        <NavigationContainer
          theme={{
            dark: true,
            colors: {
              primary: COLORS.primary,
              background: COLORS.background,
              card: COLORS.card,
              text: COLORS.textPrimary,
              border: COLORS.border,
              notification: COLORS.primary,
            },
            fonts: {
              regular: { fontFamily: 'System', fontWeight: '400' },
              medium: { fontFamily: 'System', fontWeight: '500' },
              bold: { fontFamily: 'System', fontWeight: '700' },
              heavy: { fontFamily: 'System', fontWeight: '900' },
            },
          }}
        >
          <StatusBar
            barStyle="light-content"
            backgroundColor={COLORS.background}
            translucent={false}
          />
          <AppNavigator />
        </NavigationContainer>
      </BookingProvider>
    </SafeAreaProvider>
  );
}
