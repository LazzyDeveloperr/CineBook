/**
 * MovieDetailsScreen - Full movie information page
 * Layout: Banner → Title + Rating → Year/Duration/Genre → Description → Cast → Book Button
 * Matches Figma Screen 3
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import GenreChip from '../components/GenreChip';
import PrimaryButton from '../components/PrimaryButton';
import { Movie } from '../types';

const { width, height } = Dimensions.get('window');
const BANNER_HEIGHT = height * 0.4;

interface MovieDetailsScreenProps {
  route: { params: { movie: Movie } };
  navigation: any;
}

const MovieDetailsScreen: React.FC<MovieDetailsScreenProps> = ({
  route,
  navigation,
}) => {
  const { movie } = route.params;
  const [showFullDescription, setShowFullDescription] = useState(false);

  const descriptionText = showFullDescription
    ? movie.description
    : movie.description.substring(0, 150) + '...';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* ── Banner Image with Gradient Overlay ── */}
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: movie.banner || movie.poster }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(15,15,15,0.3)', 'rgba(15,15,15,0.7)', COLORS.background]}
            style={styles.bannerGradient}
          />

          {/* Back & Share buttons */}
          <View style={styles.bannerActions}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.bannerBtn}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.bannerBtn} activeOpacity={0.7}>
              <Ionicons name="share-social-outline" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* Play trailer button */}
          <TouchableOpacity style={styles.playButton} activeOpacity={0.8}>
            <Ionicons name="play" size={28} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* ── Movie Info Section ── */}
        <View style={styles.infoSection}>
          {/* Title + Rating row */}
          <View style={styles.titleRow}>
            <Text style={styles.title}>{movie.title}</Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color={COLORS.accent} />
              <Text style={styles.ratingText}>{movie.rating}</Text>
            </View>
          </View>

          {/* Year • Duration • Genres */}
          <Text style={styles.metaText}>
            {movie.year} • {movie.duration} • {movie.genres.join(', ')}
          </Text>

          {/* Genre Chips */}
          <View style={styles.genreRow}>
            {movie.genres.map((genre, index) => (
              <GenreChip key={index} label={genre} />
            ))}
          </View>

          {/* Description */}
          <Text style={styles.description}>{descriptionText}</Text>
          <TouchableOpacity
            onPress={() => setShowFullDescription(!showFullDescription)}
            activeOpacity={0.7}
          >
            <Text style={styles.readMore}>
              {showFullDescription ? 'Show less' : '...Read more'}
            </Text>
          </TouchableOpacity>

          {/* ── Cast Section ── */}
          <View style={styles.castHeader}>
            <Text style={styles.castTitle}>Cast</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            horizontal
            data={movie.cast}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.castItem}>
                <Image
                  source={{ uri: item.photo }}
                  style={styles.castPhoto}
                  resizeMode="cover"
                />
                <Text style={styles.castName} numberOfLines={2}>
                  {item.name}
                </Text>
              </View>
            )}
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ── Fixed Bottom: Book Tickets Button ── */}
      <View style={styles.bottomBar}>
        <PrimaryButton
          title="Book Tickets"
          onPress={() => navigation.navigate('TheatreSelection', { movie })}
          style={styles.bookButton}
        />
      </View>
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

  // ── Banner ──
  bannerContainer: {
    height: BANNER_HEIGHT,
    position: 'relative',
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
  },
  bannerActions: {
    position: 'absolute',
    top: 50,
    left: SIZES.screenPadding,
    right: SIZES.screenPadding,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bannerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    position: 'absolute',
    top: BANNER_HEIGHT / 2 - 25,
    left: width / 2 - 25,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(229, 9, 20, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── Info Section ──
  infoSection: {
    paddingHorizontal: SIZES.screenPadding,
    paddingTop: SIZES.base,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  title: {
    color: COLORS.white,
    fontSize: SIZES.h2,
    ...FONTS.bold,
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 193, 7, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: SIZES.radiusSm,
    marginLeft: SIZES.md,
  },
  ratingText: {
    color: COLORS.accent,
    fontSize: SIZES.body2,
    ...FONTS.bold,
  },
  metaText: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body2,
    ...FONTS.regular,
    marginBottom: SIZES.md,
  },
  genreRow: {
    flexDirection: 'row',
    marginBottom: SIZES.base,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body2,
    ...FONTS.regular,
    lineHeight: 22,
  },
  readMore: {
    color: COLORS.primary,
    fontSize: SIZES.body2,
    ...FONTS.medium,
    marginTop: 4,
    marginBottom: SIZES.xl,
  },

  // ── Cast ──
  castHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  castTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: SIZES.body2,
    ...FONTS.medium,
  },
  castItem: {
    alignItems: 'center',
    marginRight: SIZES.base,
    width: 70,
  },
  castPhoto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.card,
    marginBottom: SIZES.sm,
  },
  castName: {
    color: COLORS.textSecondary,
    fontSize: SIZES.small,
    ...FONTS.regular,
    textAlign: 'center',
    lineHeight: 14,
  },

  // ── Bottom Bar ──
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: 34,
    paddingTop: SIZES.md,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  bookButton: {
    width: '100%',
  },
});

export default MovieDetailsScreen;
