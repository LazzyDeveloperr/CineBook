/**
 * MovieCard - Reusable movie poster card with title + rating
 * Used in: Home Screen (Now Showing, Coming Soon sections)
 */

import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { Movie } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SIZES.screenPadding * 2 - SIZES.md * 2) / 3;

interface MovieCardProps {
  movie: Movie;
  onPress: () => void;
  size?: 'small' | 'medium';
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress, size = 'small' }) => {
  const cardWidth = size === 'medium' ? CARD_WIDTH * 1.2 : CARD_WIDTH;
  const cardHeight = size === 'medium' ? cardWidth * 1.5 : cardWidth * 1.4;

  return (
    <TouchableOpacity
      style={[styles.container, { width: cardWidth }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Poster Image */}
      <View style={[styles.imageContainer, { height: cardHeight }]}>
        <Image
          source={{ uri: movie.poster }}
          style={styles.poster}
          resizeMode="cover"
        />
      </View>

      {/* Title */}
      <Text style={styles.title} numberOfLines={2}>
        {movie.title}
      </Text>

      {/* Rating */}
      <View style={styles.ratingRow}>
        <Ionicons name="star" size={12} color={COLORS.accent} />
        <Text style={styles.rating}>{movie.rating}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: SIZES.md,
  },
  imageContainer: {
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    backgroundColor: COLORS.card,
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: SIZES.caption,
    ...FONTS.medium,
    marginTop: SIZES.sm,
    lineHeight: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    gap: 3,
  },
  rating: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
});

export default MovieCard;
