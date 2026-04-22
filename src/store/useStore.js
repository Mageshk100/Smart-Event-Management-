import { create } from 'zustand';
import { MOCK_USERS, MOCK_EVENTS, MOCK_BOOKINGS, MOCK_NOTIFICATIONS, MOCK_REVIEWS } from '../data/mockData';
import toast from 'react-hot-toast';

const useStore = create((set, get) => ({
  // ===== AUTH STATE =====
  currentUser: null,
  isAuthenticated: false,

  login: (email, password) => {
    const user = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (user) {
      set({ currentUser: user, isAuthenticated: true });
      toast.success(`Welcome back, ${user.name}!`);
      return { success: true, user };
    }
    toast.error('Invalid email or password');
    return { success: false };
  },

  register: (name, email, password, role = 'attendee') => {
    const exists = MOCK_USERS.find(u => u.email === email);
    if (exists) {
      toast.error('Email already registered');
      return { success: false };
    }
    const newUser = {
      id: `u_${Date.now()}`,
      name,
      email,
      password,
      role,
      avatar: null,
      bio: '',
      createdAt: new Date().toISOString().split('T')[0],
    };
    MOCK_USERS.push(newUser);
    set({ currentUser: newUser, isAuthenticated: true });
    toast.success('Account created successfully!');
    return { success: true, user: newUser };
  },

  logout: () => {
    set({ currentUser: null, isAuthenticated: false });
    toast.success('Logged out successfully');
  },

  updateProfile: (updates) => {
    const { currentUser } = get();
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    set({ currentUser: updated });
    toast.success('Profile updated!');
  },

  // ===== EVENTS STATE =====
  events: [...MOCK_EVENTS],
  searchQuery: '',
  selectedCategory: '',
  priceFilter: 'all',
  dateFilter: '',

  setSearchQuery: (q) => set({ searchQuery: q }),
  setSelectedCategory: (c) => set({ selectedCategory: c }),
  setPriceFilter: (f) => set({ priceFilter: f }),
  setDateFilter: (d) => set({ dateFilter: d }),

  getFilteredEvents: () => {
    const { events, searchQuery, selectedCategory, priceFilter, dateFilter } = get();
    let filtered = events.filter(e => e.status === 'published');

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (selectedCategory) {
      filtered = filtered.filter(e => e.category === selectedCategory);
    }
    if (priceFilter === 'free') {
      filtered = filtered.filter(e => e.price === 0);
    } else if (priceFilter === 'paid') {
      filtered = filtered.filter(e => e.price > 0);
    }
    if (dateFilter) {
      filtered = filtered.filter(e => e.date >= dateFilter);
    }
    return filtered;
  },

  getFeaturedEvents: () => {
    const { events } = get();
    return events.filter(e => e.featured && e.status === 'published');
  },

  getEventById: (id) => {
    const { events } = get();
    return events.find(e => e.id === id);
  },

  createEvent: (eventData) => {
    const { currentUser } = get();
    if (!currentUser) return null;
    const newEvent = {
      ...eventData,
      id: `e_${Date.now()}`,
      organizerId: currentUser.id,
      organizerName: currentUser.name,
      ticketsSold: 0,
      rating: 0,
      totalReviews: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    set(state => ({ events: [...state.events, newEvent] }));
    toast.success('Event created successfully!');
    return newEvent;
  },

  updateEvent: (id, updates) => {
    set(state => ({
      events: state.events.map(e => e.id === id ? { ...e, ...updates } : e)
    }));
    toast.success('Event updated!');
  },

  deleteEvent: (id) => {
    set(state => ({
      events: state.events.filter(e => e.id !== id)
    }));
    toast.success('Event deleted');
  },

  // ===== BOOKINGS STATE =====
  bookings: [...MOCK_BOOKINGS],

  getUserBookings: () => {
    const { bookings, currentUser } = get();
    if (!currentUser) return [];
    return bookings.filter(b => b.userId === currentUser.id);
  },

  createBooking: (eventId, ticketType, quantity) => {
    const { currentUser, events } = get();
    if (!currentUser) {
      toast.error('Please login to book tickets');
      return null;
    }
    const event = events.find(e => e.id === eventId);
    if (!event) return null;

    const ticket = event.ticketTypes.find(t => t.name === ticketType);
    if (!ticket || ticket.available < quantity) {
      toast.error('Not enough tickets available');
      return null;
    }

    const booking = {
      id: `b_${Date.now()}`,
      userId: currentUser.id,
      eventId,
      eventTitle: event.title,
      ticketType,
      quantity,
      totalPrice: ticket.price * quantity,
      status: 'confirmed',
      ticketCode: `EVT-${event.id.toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      bookedAt: new Date().toISOString().split('T')[0],
    };

    // Update ticket availability
    ticket.available -= quantity;
    set(state => ({
      bookings: [...state.bookings, booking],
      events: state.events.map(e =>
        e.id === eventId
          ? { ...e, ticketsSold: e.ticketsSold + quantity }
          : e
      ),
    }));

    toast.success('Booking confirmed! 🎉');
    return booking;
  },

  cancelBooking: (bookingId) => {
    set(state => ({
      bookings: state.bookings.map(b =>
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      )
    }));
    toast.success('Booking cancelled. Refund will be processed.');
  },

  // ===== NOTIFICATIONS =====
  notifications: [...MOCK_NOTIFICATIONS],

  getUserNotifications: () => {
    const { notifications, currentUser } = get();
    if (!currentUser) return [];
    return notifications.filter(n => n.userId === currentUser.id);
  },

  markNotificationRead: (id) => {
    set(state => ({
      notifications: state.notifications.map(n =>
        n.id === id ? { ...n, read: true } : n
      )
    }));
  },

  getUnreadCount: () => {
    const { notifications, currentUser } = get();
    if (!currentUser) return 0;
    return notifications.filter(n => n.userId === currentUser.id && !n.read).length;
  },

  // ===== REVIEWS =====
  reviews: [...MOCK_REVIEWS],

  getEventReviews: (eventId) => {
    const { reviews } = get();
    return reviews.filter(r => r.eventId === eventId);
  },

  addReview: (eventId, rating, comment) => {
    const { currentUser } = get();
    if (!currentUser) return;
    const review = {
      id: `r_${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      eventId,
      rating,
      comment,
      createdAt: new Date().toISOString().split('T')[0],
    };
    set(state => ({
      reviews: [...state.reviews, review]
    }));
    toast.success('Review submitted!');
  },

  // ===== WISHLIST =====
  wishlist: [],

  toggleWishlist: (eventId) => {
    const { wishlist } = get();
    const exists = wishlist.includes(eventId);
    if (exists) {
      set({ wishlist: wishlist.filter(id => id !== eventId) });
      toast('Removed from wishlist', { icon: '💔' });
    } else {
      set({ wishlist: [...wishlist, eventId] });
      toast('Added to wishlist!', { icon: '❤️' });
    }
  },

  isInWishlist: (eventId) => {
    return get().wishlist.includes(eventId);
  },

  getWishlistEvents: () => {
    const { events, wishlist } = get();
    return events.filter(e => wishlist.includes(e.id));
  },
}));

export default useStore;
