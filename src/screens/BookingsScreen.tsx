/**
 * BookingsScreen - My Bookings with Upcoming/Previous tabs
 * Shows booking cards with movie info, seat details, QR code
 * Matches Figma Screen 8
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { useBookings } from '../context/BookingContext';
import QRCode from '../components/QRCode';
import PrimaryButton from '../components/PrimaryButton';
import { Booking } from '../types';

interface BookingsScreenProps {
  navigation: any;
}

const BookingsScreen: React.FC<BookingsScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'previous'>('upcoming');
  const { state } = useBookings();

  const upcomingBookings = state.bookings.filter((b) => b.status === 'upcoming');
  const previousBookings = state.bookings.filter(
    (b) => b.status === 'completed' || b.status === 'cancelled'
  );

  const bookings = activeTab === 'upcoming' ? upcomingBookings : previousBookings;

  const renderBookingCard = (booking: Booking) => (
    <View key={booking.id} style={styles.bookingCard}>
      {/* Movie Info Row */}
      <View style={styles.movieRow}>
        <Image
          source={{ uri: booking.movie.poster }}
          style={styles.poster}
          resizeMode="cover"
        />
        <View style={styles.movieInfo}>
          <Text style={styles.movieTitle}>{booking.movie.title}</Text>
          <Text style={styles.movieMeta}>
            {booking.date} • {booking.time}
          </Text>
          <Text style={styles.movieMeta}>{booking.theatre}</Text>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Seats & Booking ID */}
      <View style={styles.detailsRow}>
        <View>
          <Text style={styles.detailLabel}>Seats</Text>
          <Text style={styles.detailValue}>{booking.seats.join(', ')}</Text>
        </View>
        <View style={styles.detailRight}>
          <Text style={styles.detailLabel}>Booking ID</Text>
          <Text style={styles.detailValue}>{booking.bookingId}</Text>
        </View>
      </View>

      {/* QR Code */}
      <View style={styles.qrContainer}>
        <QRCode value={booking.bookingId} size={140} />
        <Text style={styles.qrHint}>Scan at theatre to check-in</Text>
      </View>

      {/* View Details Button */}
      <PrimaryButton
        title="View Details"
        onPress={() => {}}
        variant="outlined"
        style={styles.viewDetailsButton}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
          onPress={() => setActiveTab('upcoming')}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'upcoming' && styles.tabTextActive,
            ]}
          >
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'previous' && styles.tabActive]}
          onPress={() => setActiveTab('previous')}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'previous' && styles.tabTextActive,
            ]}
          >
            Previous
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bookings List */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {bookings.length > 0 ? (
          bookings.map(renderBookingCard)
        ) : (
          <View style={styles.emptyState}>
            <Ionicons
              name="ticket-outline"
              size={64}
              color={COLORS.textMuted}
            />
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'upcoming'
                ? 'Book a movie to see your tickets here'
                : 'Your past bookings will appear here'}
            </Text>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 56,
  },

  // ── Header ──
  header: {
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: SIZES.md,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: SIZES.h2,
    ...FONTS.bold,
  },

  // ── Tabs ──
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.screenPadding,
    marginBottom: SIZES.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    paddingVertical: SIZES.md,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body2,
    ...FONTS.medium,
  },
  tabTextActive: {
    color: COLORS.white,
    ...FONTS.semiBold,
  },

  // ── Booking Card ──
  scrollView: {
    flex: 1,
    paddingHorizontal: SIZES.screenPadding,
  },
  bookingCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    marginBottom: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  movieRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  poster: {
    width: 50,
    height: 72,
    borderRadius: SIZES.radiusSm,
    backgroundColor: COLORS.surface,
  },
  movieInfo: {
    flex: 1,
    marginLeft: SIZES.md,
  },
  movieTitle: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.bold,
    marginBottom: 4,
  },
  movieMeta: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SIZES.md,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.base,
  },
  detailRight: {
    alignItems: 'flex-end',
  },
  detailLabel: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
  detailValue: {
    color: COLORS.white,
    fontSize: SIZES.body2,
    ...FONTS.semiBold,
    marginTop: 2,
  },

  // ── QR Code ──
  qrContainer: {
    alignItems: 'center',
    paddingVertical: SIZES.base,
  },
  qrHint: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    marginTop: SIZES.sm,
  },
  viewDetailsButton: {
    marginTop: SIZES.sm,
  },

  // ── Empty State ──
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.semiBold,
    marginTop: SIZES.base,
  },
  emptySubtitle: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body2,
    ...FONTS.regular,
    marginTop: SIZES.sm,
    textAlign: 'center',
  },
});

export default BookingsScreen;
