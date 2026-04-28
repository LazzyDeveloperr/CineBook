/**
 * TypeScript type definitions for CineBook app
 */

export interface Movie {
  id: string;
  title: string;
  poster: string;
  banner: string;
  rating: number;
  year: number;
  duration: string;
  genres: string[];
  description: string;
  cast: CastMember[];
  language: string;
  director: string;
}

export interface CastMember {
  id: string;
  name: string;
  photo: string;
  character?: string;
}

export interface Theatre {
  id: string;
  name: string;
  distance: string;
  location: string;
  rating: number;
  showtimes: string[];
}

export interface ShowDate {
  day: string;
  date: number;
  month: string;
  isSelected: boolean;
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  status: 'available' | 'selected' | 'booked';
  price: number;
}

export interface Booking {
  id: string;
  bookingId: string;
  movie: Movie;
  theatre: string;
  date: string;
  time: string;
  seats: string[];
  totalAmount: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  qrCode?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
}

// Navigation types
export type RootStackParamList = {
  Splash: undefined;
  MainTabs: undefined;
  MovieDetails: { movie: Movie };
  TheatreSelection: { movie: Movie };
  SeatSelection: { movie: Movie; theatre: string; date: string; time: string };
  Payment: {
    movie: Movie;
    theatre: string;
    date: string;
    time: string;
    seats: string[];
    totalAmount: number;
  };
  BookingConfirmation: {
    booking: Booking;
  };
};

export type TabParamList = {
  Home: undefined;
  Movies: undefined;
  Bookings: undefined;
  Profile: undefined;
};
