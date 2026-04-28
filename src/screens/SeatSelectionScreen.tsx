/**
 * SeatSelectionScreen - Interactive seat map with selection state
 * Layout: Header → Screen indicator → Column numbers → Seat grid → Legend → Bottom bar
 * Matches Figma Screen 5
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { generateSeatMap } from '../services/mockData';
import ScreenHeader from '../components/ScreenHeader';
import SeatTile from '../components/SeatTile';
import PrimaryButton from '../components/PrimaryButton';
import { Movie, Seat } from '../types';

const { width } = Dimensions.get('window');

interface SeatSelectionScreenProps {
  route: {
    params: {
      movie: Movie;
      theatre: string;
      date: string;
      time: string;
    };
  };
  navigation: any;
}

const SeatSelectionScreen: React.FC<SeatSelectionScreenProps> = ({
  route,
  navigation,
}) => {
  const { movie, theatre, date, time } = route.params;
  const [seatMap, setSeatMap] = useState<Seat[][]>(() => generateSeatMap());
  const SEAT_PRICE = 230;

  // Get selected seats
  const selectedSeats = useMemo(() => {
    const selected: Seat[] = [];
    seatMap.forEach((row) => {
      row.forEach((seat) => {
        if (seat.status === 'selected') {
          selected.push(seat);
        }
      });
    });
    return selected;
  }, [seatMap]);

  const totalAmount = selectedSeats.length * SEAT_PRICE;

  const handleSeatPress = (rowIndex: number, seatIndex: number) => {
    setSeatMap((prevMap) => {
      const newMap = prevMap.map((row) => row.map((seat) => ({ ...seat })));
      const seat = newMap[rowIndex][seatIndex];
      if (seat.status === 'available') {
        seat.status = 'selected';
      } else if (seat.status === 'selected') {
        seat.status = 'available';
      }
      return newMap;
    });
  };

  const handleContinue = () => {
    const seatLabels = selectedSeats.map(
      (s) => `${s.row}${s.number}`
    );
    navigation.navigate('Payment', {
      movie,
      theatre,
      date,
      time,
      seats: seatLabels,
      totalAmount,
    });
  };

  const selectedSeatLabels = selectedSeats
    .map((s) => `${s.row}${s.number}`)
    .join(', ');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.headerWrapper}>
        <ScreenHeader
          title="Select Seats"
          onBack={() => navigation.goBack()}
        />
        <Text style={styles.headerSubtitle}>
          {theatre} • {date} • {time}
        </Text>
        <Text style={styles.headerMovie}>{movie.title}</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Screen Indicator ── */}
        <View style={styles.screenContainer}>
          <View style={styles.screenCurve} />
          <Text style={styles.screenText}>SCREEN THIS WAY</Text>
        </View>

        {/* ── Column Numbers ── */}
        <View style={styles.columnNumbers}>
          <View style={styles.rowLabelSpace} />
          {Array.from({ length: 10 }, (_, i) => (
            <View key={i} style={styles.colNumCell}>
              <Text style={styles.colNumText}>{i + 1}</Text>
            </View>
          ))}
        </View>

        {/* ── Seat Grid ── */}
        {seatMap.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.seatRow}>
            {/* Row label */}
            <View style={styles.rowLabel}>
              <Text style={styles.rowLabelText}>{row[0].row}</Text>
            </View>

            {/* Seats with aisle gap */}
            {row.map((seat, seatIndex) => (
              <React.Fragment key={seat.id}>
                {/* Aisle gap after seat 3 and before seat 8 */}
                {seatIndex === 3 && <View style={styles.aisleGap} />}
                {seatIndex === 7 && <View style={styles.aisleGap} />}
                <SeatTile
                  number={seat.number}
                  status={seat.status}
                  onPress={() => handleSeatPress(rowIndex, seatIndex)}
                />
              </React.Fragment>
            ))}
          </View>
        ))}

        {/* ── Legend ── */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.legendAvailable]} />
            <Text style={styles.legendText}>Available</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.legendSelected]} />
            <Text style={styles.legendText}>Selected</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.legendBooked]} />
            <Text style={styles.legendText}>Booked</Text>
          </View>
        </View>
      </ScrollView>

      {/* ── Bottom Bar ── */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomInfo}>
          <View>
            <Text style={styles.bottomLabel}>
              {selectedSeats.length > 0
                ? `${selectedSeats.length} Seat${selectedSeats.length > 1 ? 's' : ''} Selected`
                : 'No Seats Selected'}
            </Text>
            {selectedSeats.length > 0 && (
              <Text style={styles.bottomSeats}>{selectedSeatLabels}</Text>
            )}
          </View>
          <View style={styles.bottomRight}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>₹{totalAmount.toFixed(2)}</Text>
          </View>
        </View>
        <PrimaryButton
          title="Continue"
          onPress={handleContinue}
          disabled={selectedSeats.length === 0}
          style={styles.continueButton}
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
  headerWrapper: {
    paddingBottom: SIZES.sm,
  },
  headerSubtitle: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    textAlign: 'center',
    marginTop: -4,
  },
  headerMovie: {
    color: COLORS.primary,
    fontSize: SIZES.body2,
    ...FONTS.semiBold,
    textAlign: 'center',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: SIZES.xl,
  },

  // ── Screen Indicator ──
  screenContainer: {
    alignItems: 'center',
    marginTop: SIZES.lg,
    marginBottom: SIZES.xl,
  },
  screenCurve: {
    width: width * 0.65,
    height: 30,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    borderWidth: 2,
    borderColor: COLORS.surfaceLight,
    borderBottomWidth: 0,
    marginBottom: SIZES.sm,
  },
  screenText: {
    color: COLORS.textMuted,
    fontSize: SIZES.small,
    ...FONTS.medium,
    letterSpacing: 2,
  },

  // ── Column Numbers ──
  columnNumbers: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.xs,
    justifyContent: 'center',
  },
  rowLabelSpace: {
    width: 20,
    marginRight: 4,
  },
  colNumCell: {
    width: 28,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
  },
  colNumText: {
    color: COLORS.textMuted,
    fontSize: 9,
    ...FONTS.medium,
  },

  // ── Seat Grid ──
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  rowLabel: {
    width: 20,
    alignItems: 'center',
    marginRight: 4,
  },
  rowLabelText: {
    color: COLORS.textMuted,
    fontSize: 10,
    ...FONTS.medium,
  },
  aisleGap: {
    width: 12,
  },

  // ── Legend ──
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SIZES.xl,
    marginTop: SIZES.xl,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.sm,
  },
  legendBox: {
    width: 18,
    height: 18,
    borderRadius: 3,
  },
  legendAvailable: {
    borderWidth: 1,
    borderColor: COLORS.seatBorder,
  },
  legendSelected: {
    backgroundColor: COLORS.primary,
  },
  legendBooked: {
    backgroundColor: COLORS.seatAvailable,
  },
  legendText: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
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
  bottomInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  bottomLabel: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
  bottomSeats: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.bold,
    marginTop: 2,
  },
  bottomRight: {
    alignItems: 'flex-end',
  },
  totalLabel: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
  totalAmount: {
    color: COLORS.primary,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },
  continueButton: {
    width: '100%',
  },
});

export default SeatSelectionScreen;
