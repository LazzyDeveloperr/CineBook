/**
 * HomeScreen - Main screen with movie listings
 * Layout: Location header → Search bar → Banner → Now Showing → Coming Soon
 * Matches Figma Screen 2 exactly
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, FONTS, SHADOWS } from '../utils/theme';
import { NOW_SHOWING, COMING_SOON, BANNER_MOVIE, MOVIES } from '../services/mockData';
import MovieCard from '../components/MovieCard';
import SectionHeader from '../components/SectionHeader';
import { Movie } from '../types';

const { width } = Dimensions.get('window');
const BANNER_HEIGHT = 200;

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('MovieDetails', { movie });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* ── Header: Location + Notifications + Profile ── */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.locationRow} activeOpacity={0.7}>
            <Ionicons name="location-sharp" size={18} color={COLORS.primary} />
            <Text style={styles.locationText}>Pune, India</Text>
            <Ionicons
              name="chevron-down"
              size={16}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color={COLORS.white}
              />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.7}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={18} color={COLORS.white} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Search Bar ── */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={18}
            color={COLORS.textMuted}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for movies, theatres..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* ── Banner Carousel ── */}
        <TouchableOpacity
          style={styles.bannerContainer}
          onPress={() => handleMoviePress(BANNER_MOVIE)}
          activeOpacity={0.9}
        >
          <Image
            source={{ uri: BANNER_MOVIE.banner }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(15,15,15,0.8)', COLORS.background]}
            style={styles.bannerGradient}
          >
            <View style={styles.bannerContent}>
              <Text style={styles.bannerLabel}>Now in Theatres</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* ── Now Showing Section ── */}
        <SectionHeader title="Now Showing" onSeeAll={() => {}} />
        <FlatList
          horizontal
          data={NOW_SHOWING}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MovieCard movie={item} onPress={() => handleMoviePress(item)} />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.movieList}
        />

        {/* ── Coming Soon Section ── */}
        <View style={styles.sectionSpacing} />
        <SectionHeader title="Coming Soon" onSeeAll={() => {}} />
        <FlatList
          horizontal
          data={COMING_SOON}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MovieCard movie={item} onPress={() => handleMoviePress(item)} />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.movieList}
        />

        {/* Bottom spacing for tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.screenPadding,
    paddingTop: 56,
    paddingBottom: SIZES.md,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    color: COLORS.white,
    fontSize: SIZES.body2,
    ...FONTS.medium,
    marginHorizontal: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── Search ──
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

  // ── Banner ──
  bannerContainer: {
    marginHorizontal: SIZES.screenPadding,
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    height: BANNER_HEIGHT,
    marginBottom: SIZES.lg,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: BANNER_HEIGHT * 0.6,
    justifyContent: 'flex-end',
    paddingBottom: SIZES.md,
    paddingHorizontal: SIZES.md,
  },
  bannerContent: {
    gap: 4,
  },
  bannerLabel: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.medium,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },

  // ── Lists ──
  movieList: {
    paddingHorizontal: SIZES.screenPadding,
  },
  sectionSpacing: {
    height: SIZES.xl,
  },
});

export default HomeScreen;
