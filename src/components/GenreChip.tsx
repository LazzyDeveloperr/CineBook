/**
 * GenreChip - Small rounded tag for genre display
 * Used in: Movie Details Screen
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../utils/theme';

interface GenreChipProps {
  label: string;
}

const GenreChip: React.FC<GenreChipProps> = ({ label }) => {
  return (
    <View style={styles.chip}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.xs + 2,
    borderRadius: SIZES.radiusSm,
    borderWidth: 1,
    borderColor: COLORS.textMuted,
    marginRight: SIZES.sm,
    backgroundColor: COLORS.transparent,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
});

export default GenreChip;
