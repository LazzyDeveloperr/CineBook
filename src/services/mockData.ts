/**
 * Mock data for CineBook app
 * Movies, theatres, showtimes, and bookings
 */

import { Movie, Theatre, ShowDate, Booking, PaymentMethod, Seat } from '../types';

// ─── Movie Posters (using placeholder image URLs) ───────────────────────────
// In production, replace with actual image assets or CDN URLs

export const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Inception',
    poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg',
    rating: 8.8,
    year: 2010,
    duration: '2h 28m',
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    description:
      'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO. Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state.',
    cast: [
      { id: 'c1', name: 'Leonardo\nDiCaprio', photo: 'https://image.tmdb.org/t/p/w200/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg' },
      { id: 'c2', name: 'Joseph\nGordon-Levitt', photo: 'https://image.tmdb.org/t/p/w200/z2FA8js799xqtfiFjBTicFYdfk.jpg' },
      { id: 'c3', name: 'Elliot\nPage', photo: 'https://image.tmdb.org/t/p/w200/nXO8DE4biVXY4UDYP0NdIY1zvXS.jpg' },
      { id: 'c4', name: 'Tom\nHardy', photo: 'https://image.tmdb.org/t/p/w200/d81K0RH8UX7tZj49tZaQhZ9ewH.jpg' },
    ],
    language: 'English',
    director: 'Christopher Nolan',
  },
  {
    id: '2',
    title: 'Kalki 2898 AD',
    poster: 'https://image.tmdb.org/t/p/w500/rstcAnBeCkxNQjNp3YXrF6IP1tW.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/o8XSR1SONnjcsv84NRu6Mwsl5io.jpg',
    rating: 7.5,
    year: 2024,
    duration: '2h 51m',
    genres: ['Action', 'Sci-Fi', 'Drama'],
    description:
      'In a dystopian future set in 2898 AD, the world is on the brink of destruction. A modern-day avatar of Vishnu must rise to protect humanity from the forces of darkness.',
    cast: [
      { id: 'c5', name: 'Prabhas', photo: 'https://image.tmdb.org/t/p/w200/u6RVP8ukgLaymeoi5VmX0JRAcCn.jpg' },
      { id: 'c6', name: 'Deepika\nPadukone', photo: 'https://image.tmdb.org/t/p/w200/rzvvBQ0r6oiqDdzcsdTRB7jN4Rx.jpg' },
      { id: 'c7', name: 'Amitabh\nBachchan', photo: 'https://image.tmdb.org/t/p/w200/u69PvpWqGkywSm0YjFiw77j9eqS.jpg' },
      { id: 'c8', name: 'Kamal\nHaasan', photo: 'https://image.tmdb.org/t/p/w200/17zscZgz4wOlGDd3Gziw4YbI3G.jpg' },
    ],
    language: 'Telugu',
    director: 'Nag Ashwin',
  },
  {
    id: '3',
    title: 'Deadpool & Wolverine',
    poster: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg',
    rating: 8.3,
    year: 2024,
    duration: '2h 8m',
    genres: ['Action', 'Comedy', 'Sci-Fi'],
    description:
      'Deadpool is offered a place in the Marvel Cinematic Universe by the Time Variance Authority, but instead recruits a variant of Wolverine to save his universe from extinction.',
    cast: [
      { id: 'c9', name: 'Ryan\nReynolds', photo: 'https://image.tmdb.org/t/p/w200/4SYTH5FdB0dAORV98Nwg3llgVnY.jpg' },
      { id: 'c10', name: 'Hugh\nJackman', photo: 'https://image.tmdb.org/t/p/w200/oX6CpXmnXCHLyqsa4NEed1DZAKx.jpg' },
    ],
    language: 'English',
    director: 'Shawn Levy',
  },
  {
    id: '4',
    title: 'Inside Out 2',
    poster: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg',
    rating: 8.1,
    year: 2024,
    duration: '1h 40m',
    genres: ['Animation', 'Comedy', 'Family'],
    description:
      'Riley enters puberty and new emotions take control. Joy, Sadness, Anger, Fear and Disgust must welcome new emotions like Anxiety, Envy, Ennui and Embarrassment.',
    cast: [
      { id: 'c11', name: 'Amy\nPoehler', photo: 'https://image.tmdb.org/t/p/w200/rwmvRonpluV6dCPiQissYrchvSD.jpg' },
      { id: 'c12', name: 'Maya\nHawke', photo: 'https://image.tmdb.org/t/p/w200/evjbbHM1bzA6Ma5Ptjwa4WkYkkj.jpg' },
    ],
    language: 'English',
    director: 'Kelsey Mann',
  },
  {
    id: '5',
    title: 'Bad Boys: Ride or Die',
    poster: 'https://image.tmdb.org/t/p/w500/oGythE98MYleE6mZlGs5oBGkux1.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/oGythE98MYleE6mZlGs5oBGkux1.jpg',
    rating: 7.2,
    year: 2024,
    duration: '1h 55m',
    genres: ['Action', 'Comedy', 'Crime'],
    description:
      'When their late police captain is linked to drug cartels, Miami detectives Mike Lowrey and Marcus Burnett must race against time to clear his name.',
    cast: [
      { id: 'c13', name: 'Will\nSmith', photo: 'https://image.tmdb.org/t/p/w200/8TlKqbXYgHmmaEoPBJ7djJ8Rxxa.jpg' },
      { id: 'c14', name: 'Martin\nLawrence', photo: 'https://image.tmdb.org/t/p/w200/y3SQzIPUPJpdueb1DkbTYph68nk.jpg' },
    ],
    language: 'English',
    director: 'Adil & Bilall',
  },
  {
    id: '6',
    title: 'Despicable Me 4',
    poster: 'https://image.tmdb.org/t/p/w500/wWba3TaojhK7NdycRhoQpsG0FaH.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/wWba3TaojhK7NdycRhoQpsG0FaH.jpg',
    rating: 6.8,
    year: 2024,
    duration: '1h 35m',
    genres: ['Animation', 'Comedy', 'Family'],
    description:
      'Gru, Lucy, Margo, Edith, and Agnes welcome a new member to the family, Gru Jr., who is intent on tormenting his father.',
    cast: [
      { id: 'c15', name: 'Steve\nCarell', photo: 'https://image.tmdb.org/t/p/w200/cS7Cbyff6wFVfUGem497vy9LS7A.jpg' },
    ],
    language: 'English',
    director: 'Chris Renaud',
  },
  {
    id: '7',
    title: 'Twisters',
    poster: 'https://image.tmdb.org/t/p/w500/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg',
    rating: 7.4,
    year: 2024,
    duration: '2h 2m',
    genres: ['Action', 'Adventure', 'Drama'],
    description:
      'As storm season intensifies, rival groups of storm chasers converge in central Oklahoma to test their experimental technology.',
    cast: [
      { id: 'c16', name: 'Daisy\nEdgar-Jones', photo: 'https://image.tmdb.org/t/p/w200/2WqBq58zRBD5HW4qAyPrMzpcR34.jpg' },
      { id: 'c17', name: 'Glen\nPowell', photo: 'https://image.tmdb.org/t/p/w200/fUnIaJkdgvQTztyR1nLeUceSzly.jpg' },
    ],
    language: 'English',
    director: 'Lee Isaac Chung',
  },
];

// ─── Now Showing & Coming Soon ──────────────────────────────────────────────

export const NOW_SHOWING = MOVIES.slice(0, 4);
export const COMING_SOON = MOVIES.slice(4);
export const BANNER_MOVIE = MOVIES[1]; // Kalki 2898 AD as the banner

// ─── Theatres ───────────────────────────────────────────────────────────────

export const THEATRES: Theatre[] = [
  {
    id: 't1',
    name: 'PVR ICON Phoenix Marketcity',
    distance: '2.4 km',
    location: 'Viman Nagar',
    rating: 4.6,
    showtimes: ['10:00 AM', '01:15 PM', '04:30 PM', '07:45 PM', '10:30 PM'],
  },
  {
    id: 't2',
    name: 'INOX Bund Garden',
    distance: '3.1 km',
    location: 'Koregaon Park',
    rating: 4.4,
    showtimes: ['11:00 AM', '02:15 PM', '05:30 PM', '08:45 PM', '11:00 PM'],
  },
  {
    id: 't3',
    name: 'Cinepolis Westend Mall',
    distance: '4.2 km',
    location: 'Aundh',
    rating: 4.3,
    showtimes: ['10:30 AM', '01:45 PM', '04:45 PM', '07:30 PM', '10:15 PM'],
  },
];

// ─── Show Dates ─────────────────────────────────────────────────────────────

export const SHOW_DATES: ShowDate[] = [
  { day: 'Fri', date: 24, month: 'May', isSelected: true },
  { day: 'Sat', date: 25, month: 'May', isSelected: false },
  { day: 'Sun', date: 26, month: 'May', isSelected: false },
  { day: 'Mon', date: 27, month: 'May', isSelected: false },
  { day: 'Tue', date: 28, month: 'May', isSelected: false },
];

// ─── Seat Map Generator ────────────────────────────────────────────────────

export const generateSeatMap = (): Seat[][] => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 10;
  const seatPrice = 230;

  // Pre-defined booked seats for realism
  const bookedSeats = new Set([
    'A-1', 'A-2', 'B-1', 'B-2', 'B-3',
    'C-2', 'C-5', 'C-6',
    'D-1', 'D-2', 'D-3', 'D-9', 'D-10',
    'E-5', 'E-6', 'E-7',
    'F-7', 'F-8',
    'G-1', 'G-2', 'G-5',
    'H-3', 'H-4', 'H-8', 'H-9',
  ]);

  return rows.map((row) => {
    const seats: Seat[] = [];
    for (let i = 1; i <= seatsPerRow; i++) {
      const seatId = `${row}-${i}`;
      seats.push({
        id: seatId,
        row,
        number: i,
        status: bookedSeats.has(seatId) ? 'booked' : 'available',
        price: seatPrice,
      });
    }
    return seats;
  });
};

// ─── Payment Methods ────────────────────────────────────────────────────────

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'p1', name: 'UPI', description: 'Pay using any UPI app', icon: 'phone-portrait-outline' },
  { id: 'p2', name: 'Credit / Debit Card', description: 'Visa, MasterCard, Rupay', icon: 'card-outline' },
  { id: 'p3', name: 'Net Banking', description: 'All major banks', icon: 'business-outline' },
  { id: 'p4', name: 'Wallets', description: 'Paytm, PhonePe, Amazon Pay', icon: 'wallet-outline' },
  { id: 'p5', name: 'Pay Later', description: 'LazyPay, Simpl', icon: 'time-outline' },
];

// ─── Mock Bookings ──────────────────────────────────────────────────────────

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    bookingId: 'CB1234567890',
    movie: MOVIES[0], // Inception
    theatre: 'INOX Bund Garden',
    date: 'Fri, 24 May',
    time: '04:30 PM',
    seats: ['F7', 'F8'],
    totalAmount: 460,
    status: 'upcoming',
  },
];
