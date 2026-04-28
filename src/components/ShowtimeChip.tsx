/**
 * ShowtimeChip - Selectable showtime button
 * States: default (bordered) / selected (red filled)
 * Used in: Theatre & Showtime Selection screen
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../utils/theme';

interface ShowtimeChipProps {
  time: string;
  isSelected: boolean;
  onPress: () => void;
}

const ShowtimeChip: React.FC<ShowtimeChipProps> = ({ time, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.chip, isSelected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, isSelected && styles.selectedText]}>{time}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.sm + 2,
    borderRadius: SIZES.radiusSm,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
    backgroundColor: COLORS.transparent,
    marginRight: SIZES.sm,
    marginBottom: SIZES.sm,
    minWidth: 80,
    alignItems: 'center',
  },
  selected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  text: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
  selectedText: {
    color: COLORS.white,
  },
});

export default ShowtimeChip;
