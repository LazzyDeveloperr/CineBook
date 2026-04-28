/**
 * SectionHeader - "Now Showing" / "Coming Soon" section headers with "See All"
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../utils/theme';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  showSeeAll?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  onSeeAll,
  showSeeAll = true,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {showSeeAll && (
        <TouchableOpacity onPress={onSeeAll} activeOpacity={0.7}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.screenPadding,
    marginBottom: SIZES.md,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: SIZES.body2,
    ...FONTS.medium,
  },
});

export default SectionHeader;
