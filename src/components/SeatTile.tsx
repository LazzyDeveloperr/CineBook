/**
 * SeatTile - Individual seat in the seat selection grid
 * States: available (dark outline), selected (red), booked (filled dark)
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../utils/theme';

interface SeatTileProps {
  number: number;
  status: 'available' | 'selected' | 'booked';
  onPress: () => void;
}

const SeatTile: React.FC<SeatTileProps> = ({ number, status, onPress }) => {
  const isDisabled = status === 'booked';

  return (
    <TouchableOpacity
      style={[
        styles.seat,
        status === 'available' && styles.available,
        status === 'selected' && styles.selected,
        status === 'booked' && styles.booked,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.text,
          status === 'selected' && styles.selectedText,
          status === 'booked' && styles.bookedText,
        ]}
      >
        {number}
      </Text>
    </TouchableOpacity>
  );
};

const SEAT_SIZE = 28;

const styles = StyleSheet.create({
  seat: {
    width: SEAT_SIZE,
    height: SEAT_SIZE,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
  },
  available: {
    backgroundColor: COLORS.transparent,
    borderWidth: 1,
    borderColor: COLORS.seatBorder,
  },
  selected: {
    backgroundColor: COLORS.primary,
    borderWidth: 0,
  },
  booked: {
    backgroundColor: COLORS.seatAvailable,
    borderWidth: 0,
  },
  text: {
    fontSize: 9,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  selectedText: {
    color: COLORS.white,
  },
  bookedText: {
    color: COLORS.textDark,
  },
});

export default React.memo(SeatTile);
