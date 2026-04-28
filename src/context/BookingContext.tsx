/**
 * BookingContext - Global state management for bookings
 * Uses React Context + useReducer for clean state management
 */

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Booking } from '../types';
import { MOCK_BOOKINGS } from '../services/mockData';

// ─── State Shape ────────────────────────────────────────────────────────────

interface BookingState {
  bookings: Booking[];
}

// ─── Action Types ───────────────────────────────────────────────────────────

type BookingAction =
  | { type: 'ADD_BOOKING'; payload: Booking }
  | { type: 'CANCEL_BOOKING'; payload: string };

// ─── Reducer ────────────────────────────────────────────────────────────────

const bookingReducer = (state: BookingState, action: BookingAction): BookingState => {
  switch (action.type) {
    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [action.payload, ...state.bookings],
      };
    case 'CANCEL_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map((b) =>
          b.id === action.payload ? { ...b, status: 'cancelled' as const } : b
        ),
      };
    default:
      return state;
  }
};

// ─── Context ────────────────────────────────────────────────────────────────

interface BookingContextType {
  state: BookingState;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

// ─── Provider ───────────────────────────────────────────────────────────────

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(bookingReducer, {
    bookings: MOCK_BOOKINGS,
  });

  const addBooking = (booking: Booking) => {
    dispatch({ type: 'ADD_BOOKING', payload: booking });
  };

  const cancelBooking = (id: string) => {
    dispatch({ type: 'CANCEL_BOOKING', payload: id });
  };

  return (
    <BookingContext.Provider value={{ state, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
};

// ─── Hook ───────────────────────────────────────────────────────────────────

export const useBookings = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
};
