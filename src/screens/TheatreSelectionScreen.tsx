/**
 * TheatreSelectionScreen - Select date, theatre, and showtime
 * Layout: Date tabs → Theatre cards with showtime chips
 * Matches Figma Screen 4
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { THEATRES } from '../services/mockData';
import ScreenHeader from '../components/ScreenHeader';
import ShowtimeChip from '../components/ShowtimeChip';
import { Movie, ShowDate, Theatre } from '../types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const generateUpcomingDates = (count = 10): ShowDate[] => {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      day: DAYS[d.getDay()],
      date: d.getDate(),
      month: MONTHS[d.getMonth()],
      isSelected: i === 0,
    };
  });
};

const SHOW_DATES = generateUpcomingDates();

interface TheatreSelectionScreenProps {
  route: { params: { movie: Movie } };
  navigation: any;
}

const TheatreSelectionScreen: React.FC<TheatreSelectionScreenProps> = ({
  route,
  navigation,
}) => {
  const { movie } = route.params;
  const [selectedDate, setSelectedDate] = useState<number>(0);
  const [selectedTheatre, setSelectedTheatre] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleShowtimePress = (theatre: Theatre, time: string) => {
    setSelectedTheatre(theatre.id);
    setSelectedTime(time);

    // Navigate to seat selection
    navigation.navigate('SeatSelection', {
      movie,
      theatre: theatre.name,
      date: `${SHOW_DATES[selectedDate].day}, ${SHOW_DATES[selectedDate].date} ${SHOW_DATES[selectedDate].month}`,
      time,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <ScreenHeader
        title="Select Theatre & Showtime"
        subtitle={movie.title}
        onBack={() => navigation.goBack()}
      />

      {/* ── Date Selector Tabs ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.dateScroll}
        contentContainerStyle={styles.dateContainer}
      >
        {SHOW_DATES.map((date, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dateTab,
              selectedDate === index && styles.dateTabSelected,
            ]}
            onPress={() => setSelectedDate(index)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.dateDay,
                selectedDate === index && styles.dateDaySelected,
              ]}
            >
              {date.day}
            </Text>
            <Text
              style={[
                styles.dateNum,
                selectedDate === index && styles.dateNumSelected,
              ]}
            >
              {date.date}
            </Text>
            <Text
              style={[
                styles.dateMonth,
                selectedDate === index && styles.dateMonthSelected,
              ]}
            >
              {date.month}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── Theatre List ── */}
      <ScrollView
        style={styles.theatreList}
        showsVerticalScrollIndicator={false}
      >
        {THEATRES.map((theatre) => (
          <View key={theatre.id} style={styles.theatreCard}>
            {/* Theatre Header */}
            <View style={styles.theatreHeader}>
              <View style={styles.theatreInfo}>
                <Text style={styles.theatreName}>{theatre.name}</Text>
                <Text style={styles.theatreMeta}>
                  {theatre.distance} • {theatre.location}
                </Text>
              </View>
              <View style={styles.theatreRating}>
                <Ionicons name="star" size={12} color={COLORS.accent} />
                <Text style={styles.theatreRatingText}>{theatre.rating}</Text>
              </View>
            </View>

            {/* Showtime Chips */}
            <View style={styles.showtimesRow}>
              {theatre.showtimes.map((time, index) => (
                <ShowtimeChip
                  key={index}
                  time={time}
                  isSelected={
                    selectedTheatre === theatre.id && selectedTime === time
                  }
                  onPress={() => handleShowtimePress(theatre, time)}
                />
              ))}
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 44,
  },

  // ── Date Tabs ──
  dateScroll: {
    flexGrow: 0,
  },
  dateContainer: {
    paddingHorizontal: SIZES.screenPadding,
    paddingVertical: SIZES.md,
    gap: 10,
  },
  dateTab: {
    width: 56,
    height: 76,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dateTabSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dateDay: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
  dateDaySelected: {
    color: COLORS.white,
  },
  dateNum: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    ...FONTS.bold,
    marginVertical: 2,
  },
  dateNumSelected: {
    color: COLORS.white,
  },
  dateMonth: {
    color: COLORS.textSecondary,
    fontSize: SIZES.small,
    ...FONTS.regular,
  },
  dateMonthSelected: {
    color: COLORS.white,
  },

  // ── Theatre Cards ──
  theatreList: {
    flex: 1,
    paddingHorizontal: SIZES.screenPadding,
  },
  theatreCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    marginBottom: SIZES.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  theatreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.md,
  },
  theatreInfo: {
    flex: 1,
  },
  theatreName: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.semiBold,
    marginBottom: 4,
  },
  theatreMeta: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
  theatreRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  theatreRatingText: {
    color: COLORS.accent,
    fontSize: SIZES.body2,
    ...FONTS.semiBold,
  },
  showtimesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

export default TheatreSelectionScreen;
