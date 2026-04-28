/**
 * PaymentScreen - Booking summary + payment method selection
 * Layout: Summary card → Payment methods → Amount → Pay Now button
 * Matches Figma Screen 6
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
import { PAYMENT_METHODS } from '../services/mockData';
import { useBookings } from '../context/BookingContext';
import ScreenHeader from '../components/ScreenHeader';
import PrimaryButton from '../components/PrimaryButton';
import { Movie, Booking } from '../types';

interface PaymentScreenProps {
  route: {
    params: {
      movie: Movie;
      theatre: string;
      date: string;
      time: string;
      seats: string[];
      totalAmount: number;
    };
  };
  navigation: any;
}

const PaymentScreen: React.FC<PaymentScreenProps> = ({ route, navigation }) => {
  const { movie, theatre, date, time, seats, totalAmount } = route.params;
  const [selectedMethod, setSelectedMethod] = useState<string>('p1');
  const [isProcessing, setIsProcessing] = useState(false);
  const { addBooking } = useBookings();

  const handlePayNow = () => {
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      const booking: Booking = {
        id: `b${Date.now()}`,
        bookingId: `CB${Math.floor(Math.random() * 10000000000)}`,
        movie,
        theatre,
        date,
        time,
        seats,
        totalAmount,
        status: 'upcoming',
      };

      addBooking(booking);
      setIsProcessing(false);

      navigation.navigate('BookingConfirmation', { booking });
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <ScreenHeader title="Payment" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Booking Summary Card ── */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Image
              source={{ uri: movie.poster }}
              style={styles.summaryPoster}
              resizeMode="cover"
            />
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryTitle}>{movie.title}</Text>
              <Text style={styles.summaryMeta}>
                {date} • {time}
              </Text>
              <Text style={styles.summaryMeta}>{theatre}</Text>
              <Text style={styles.summaryMeta}>
                {seats.length} Seat{seats.length > 1 ? 's' : ''} • {seats.join(', ')}
              </Text>
            </View>
            <Text style={styles.summaryPrice}>₹{totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* ── Payment Methods ── */}
        <Text style={styles.sectionTitle}>Select Payment Method</Text>

        {PAYMENT_METHODS.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.methodCard,
              selectedMethod === method.id && styles.methodCardSelected,
            ]}
            onPress={() => setSelectedMethod(method.id)}
            activeOpacity={0.7}
          >
            <View style={styles.methodIcon}>
              <Ionicons
                name={method.icon as any}
                size={22}
                color={
                  selectedMethod === method.id
                    ? COLORS.primary
                    : COLORS.textSecondary
                }
              />
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodName}>{method.name}</Text>
              <Text style={styles.methodDesc}>{method.description}</Text>
            </View>
            <View
              style={[
                styles.radio,
                selectedMethod === method.id && styles.radioSelected,
              ]}
            >
              {selectedMethod === method.id && (
                <View style={styles.radioDot} />
              )}
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ── Bottom: Amount + Pay Button ── */}
      <View style={styles.bottomBar}>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>Amount Payable</Text>
          <Text style={styles.amountValue}>₹{totalAmount.toFixed(2)}</Text>
        </View>
        <PrimaryButton
          title="Pay Now"
          onPress={handlePayNow}
          loading={isProcessing}
          style={styles.payButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 44,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: SIZES.screenPadding,
  },

  // ── Summary Card ──
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    marginBottom: SIZES.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  summaryPoster: {
    width: 56,
    height: 80,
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
  summaryPrice: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },

  // ── Section Title ──
  sectionTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
    marginBottom: SIZES.base,
  },

  // ── Payment Method Cards ──
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    marginBottom: SIZES.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  methodCardSelected: {
    borderColor: COLORS.primary,
  },
  methodIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    color: COLORS.white,
    fontSize: SIZES.body2,
    ...FONTS.semiBold,
  },
  methodDesc: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    marginTop: 2,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: COLORS.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },

  // ── Bottom Bar ──
  bottomBar: {
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: 34,
    paddingTop: SIZES.md,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  amountLabel: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body2,
    ...FONTS.regular,
  },
  amountValue: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    ...FONTS.bold,
  },
  payButton: {
    width: '100%',
  },
});

export default PaymentScreen;
