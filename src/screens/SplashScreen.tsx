/**
 * SplashScreen - App launch screen
 * Dark background with cinema aesthetic, CineBook logo, loading indicator
 * Auto-navigates to Home after 2.5 seconds
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const loadingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in logo
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Loading bar animation
    Animated.timing(loadingAnim, {
      toValue: 1,
      duration: 2000,
      delay: 500,
      useNativeDriver: false,
    }).start();

    // Navigate to main app after delay
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const loadingWidth = loadingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 120],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <LinearGradient
        colors={['#1a0000', '#0F0F0F', '#0F0F0F']}
        style={styles.gradient}
      >
        {/* Cinema ambiance - subtle red glow at top */}
        <View style={styles.glowTop} />

        {/* Logo Section */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Film reel icon */}
          <View style={styles.iconCircle}>
            <Ionicons name="film" size={48} color={COLORS.primary} />
          </View>

          {/* App Name */}
          <Text style={styles.appName}>
            <Text style={styles.cine}>Cine</Text>
            <Text style={styles.book}>Book</Text>
          </Text>

          {/* Tagline */}
          <Text style={styles.tagline}>Book Movies. Enjoy Moments.</Text>
        </Animated.View>

        {/* Loading Indicator */}
        <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
          <Text style={styles.loadingText}>Loading...</Text>
          <View style={styles.loadingTrack}>
            <Animated.View
              style={[styles.loadingBar, { width: loadingWidth }]}
            />
          </View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.3,
    backgroundColor: 'rgba(229, 9, 20, 0.05)',
  },
  logoContainer: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(229, 9, 20, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xl,
    borderWidth: 2,
    borderColor: 'rgba(229, 9, 20, 0.3)',
  },
  appName: {
    fontSize: 42,
    marginBottom: SIZES.sm,
  },
  cine: {
    color: COLORS.primary,
    ...FONTS.bold,
  },
  book: {
    color: COLORS.white,
    ...FONTS.bold,
  },
  tagline: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body,
    ...FONTS.regular,
    letterSpacing: 1,
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 100,
    alignItems: 'center',
  },
  loadingText: {
    color: COLORS.textMuted,
    fontSize: SIZES.body2,
    ...FONTS.regular,
    marginBottom: SIZES.sm,
  },
  loadingTrack: {
    width: 120,
    height: 3,
    backgroundColor: COLORS.card,
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
});

export default SplashScreen;
