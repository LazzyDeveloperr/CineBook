/**
 * BookingConfirmationScreen - Success screen after payment
 * Layout: Green checkmark → Success message → Booking summary → Download/Done buttons
 * Matches Figma Screen 7
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import PrimaryButton from '../components/PrimaryButton';
import { Booking } from '../types';

interface BookingConfirmationScreenProps {
  route: { params: { booking: Booking } };
  navigation: any;
}

const BookingConfirmationScreen: React.FC<BookingConfirmationScreenProps> = ({
  route,
  navigation,
}) => {
  const { booking } = route.params;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate checkmark
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.content}>
        {/* ── Success Checkmark ── */}
        <Animated.View
          style={[
            styles.checkmarkContainer,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <View style={styles.checkmarkCircle}>
            <Ionicons name="checkmark" size={48} color={COLORS.white} />
          </View>
        </Animated.View>

        {/* ── Success Text ── */}
        <Animated.View style={[styles.textContainer, { opacity: fadeAnim }]}>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.successSubtitle}>
            Your tickets are booked successfully.
          </Text>
        </Animated.View>

        {/* ── Booking Summary Card ── */}
        <Animated.View style={[styles.summaryCard, { opacity: fadeAnim }]}>
          <View style={styles.summaryRow}>
            <Image
              source={{ uri: booking.movie.poster }}
              style={styles.summaryPoster}
              resizeMode="cover"
            />
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryTitle}>{booking.movie.title}</Text>
              <Text style={styles.summaryMeta}>
                {booking.date} • {booking.time}
              </Text>
              <Text style={styles.summaryMeta}>{booking.theatre}</Text>
              <Text style={styles.summaryMeta}>
                {booking.seats.length} Seat{booking.seats.length > 1 ? 's' : ''} •{' '}
                {booking.seats.join(', ')}
              </Text>
            </View>
          </View>

          {/* Booking ID */}
          <View style={styles.bookingIdRow}>
            <View>
              <Text style={styles.bookingIdLabel}>Booking ID</Text>
              <Text style={styles.bookingIdValue}>{booking.bookingId}</Text>
            </View>
            <Ionicons
              name="copy-outline"
              size={18}
              color={COLORS.textSecondary}
            />
          </View>
        </Animated.View>
      </View>

      {/* ── Bottom Buttons ── */}
      <View style={styles.bottomBar}>
        <PrimaryButton
          title="Download Ticket"
          onPress={() => {}}
          variant="outlined"
          style={styles.downloadButton}
        />
        <PrimaryButton
          title="Done"
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'MainTabs' }],
            })
          }
          style={styles.doneButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.screenPadding,
  },

  // ── Checkmark ──
  checkmarkContainer: {
    marginBottom: SIZES.xl,
  },
  checkmarkCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── Text ──
  textContainer: {
    alignItems: 'center',
    marginBottom: SIZES.xxl,
  },
  successTitle: {
    color: COLORS.white,
    fontSize: SIZES.h2,
    ...FONTS.bold,
    marginBottom: SIZES.sm,
  },
  successSubtitle: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body,
    ...FONTS.regular,
  },

  // ── Summary Card ──
  summaryCard: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.md,
    paddingBottom: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryPoster: {
    width: 50,
    height: 72,
    borderRadius: SIZES.radiusSm,
    backgroundColor: COLORS.surface,
  },
  summaryInfo: {
    flex: 1,
    marginLeft: SIZES.md,
  },
  summaryTitle: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.bold,
    marginBottom: 4,
  },
  summaryMeta: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    lineHeight: 18,
  },
  bookingIdRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingIdLabel: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
  bookingIdValue: {
    color: COLORS.white,
    fontSize: SIZES.body2,
    ...FONTS.semiBold,
    marginTop: 2,
  },

  // ── Bottom ──
  bottomBar: {
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: 40,
    gap: SIZES.md,
  },
  downloadButton: {
    width: '100%',
  },
  doneButton: {
    width: '100%',
  },
});

export default BookingConfirmationScreen;
