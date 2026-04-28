/**
 * ProfileScreen - User profile page
 * Placeholder with settings menu items
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';

const ProfileScreen: React.FC = () => {
  const menuItems = [
    { icon: 'person-outline', label: 'Edit Profile' },
    { icon: 'heart-outline', label: 'Favourites' },
    { icon: 'notifications-outline', label: 'Notifications' },
    { icon: 'card-outline', label: 'Payment Methods' },
    { icon: 'shield-checkmark-outline', label: 'Privacy & Security' },
    { icon: 'help-circle-outline', label: 'Help & Support' },
    { icon: 'information-circle-outline', label: 'About' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={COLORS.white} />
          </View>
          <Text style={styles.userName}>Movie Buff</Text>
          <Text style={styles.userEmail}>moviebuff@cinebook.com</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              activeOpacity={0.7}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.primary} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>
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
  avatarSection: {
    alignItems: 'center',
    paddingVertical: SIZES.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  userName: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    ...FONTS.bold,
  },
  userEmail: {
    color: COLORS.textSecondary,
    fontSize: SIZES.body2,
    ...FONTS.regular,
    marginTop: 4,
  },
  menuSection: {
    paddingHorizontal: SIZES.screenPadding,
    marginTop: SIZES.base,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  menuLabel: {
    flex: 1,
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.medium,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SIZES.sm,
    marginTop: SIZES.xxl,
    paddingVertical: SIZES.base,
  },
  signOutText: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    ...FONTS.semiBold,
  },
});

export default ProfileScreen;
