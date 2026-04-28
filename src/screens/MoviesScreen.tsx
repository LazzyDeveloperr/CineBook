/**
 * MoviesScreen - All movies in a grid layout
 * Accessible from the bottom tab bar
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { MOVIES } from '../services/mockData';
import { Movie } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SIZES.screenPadding * 2 - SIZES.md) / 2;

interface MoviesScreenProps {
  navigation: any;
}

const MoviesScreen: React.FC<MoviesScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMovies = MOVIES.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderMovie = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.movieCard}
      onPress={() => navigation.navigate('MovieDetails', { movie: item })}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: item.poster }}
        style={styles.poster}
        resizeMode="cover"
      />
      <View style={styles.cardInfo}>
        <Text style={styles.movieTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={COLORS.accent} />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.genre} numberOfLines={1}>
            • {item.genres[0]}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Movies</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={18}
          color={COLORS.textMuted}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search movies..."
          placeholderTextColor={COLORS.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Movie Grid */}
      <FlatList
        data={filteredMovies}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderMovie}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.gridRow}
        ListFooterComponent={<View style={{ height: 100 }} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 56,
  },
  header: {
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: SIZES.md,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: SIZES.h2,
    ...FONTS.bold,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    marginHorizontal: SIZES.screenPadding,
    borderRadius: SIZES.radius,
    paddingHorizontal: SIZES.md,
    height: 44,
    marginBottom: SIZES.base,
  },
  searchIcon: {
    marginRight: SIZES.sm,
  },
  searchInput: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: SIZES.body2,
    ...FONTS.regular,
  },
  grid: {
    paddingHorizontal: SIZES.screenPadding,
  },
  gridRow: {
    gap: SIZES.md,
    marginBottom: SIZES.md,
  },
  movieCard: {
    width: CARD_WIDTH,
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    backgroundColor: COLORS.card,
  },
  poster: {
    width: '100%',
    height: CARD_WIDTH * 1.4,
    backgroundColor: COLORS.surface,
  },
  cardInfo: {
    padding: SIZES.sm,
  },
  movieTitle: {
    color: COLORS.white,
    fontSize: SIZES.body2,
    ...FONTS.semiBold,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
  genre: {
    color: COLORS.textMuted,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    flex: 1,
  },
});

export default MoviesScreen;
