# 🎉 Eventify — Event Management Platform

A complete, modern, and production-ready **Event Management System** built with React, Vite, and Tailwind CSS. Discover, create, and manage events with a stunning dark-themed UI.

## ✨ Features

### 👤 User Roles & Authentication
- **Multi-role system**: Admin, Organizer, Attendee
- Secure login/register with JWT-ready architecture
- Role-based access control (RBAC) — protected routes and conditional UI
- Profile management with editable bio

### 📅 Event Management
- Create, edit, delete events with full details
- Support for ticket types (VIP, Standard, Early Bird, etc.)
- Draft & Publish modes
- Online/In-Person event toggle
- Category-based organization (10 categories)

### 🎟️ Ticketing System
- Multiple ticket tiers per event
- Unique ticket code generation (QR-ready)
- Booking management with cancel/refund support
- Real-time capacity tracking

### 🔍 Event Discovery
- Full-text search across titles, descriptions, and tags
- Category & price filters (Free/Paid)
- Featured/trending events on homepage
- Responsive event grid with animated cards

### 📊 Dashboard (Admin & Organizer)
- Revenue tracking with interactive area chart
- Events-by-category donut/pie chart
- Recent bookings table
- Key stat cards (users, events, revenue, tickets)

### 📩 Notifications
- In-app notification center
- Read/unread status with visual indicators
- Event reminders and booking confirmations

### ❤️ Additional Features
- **Reviews & Ratings** — 5-star rating system with comments
- **Wishlist** — Save events for later
- **Social Sharing** — Copy event link to clipboard
- **404 Page** — Graceful error handling

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 19 + Vite 8 |
| **Styling** | Tailwind CSS 4 |
| **State Management** | Zustand |
| **Routing** | React Router v7 |
| **Charts** | Recharts |
| **Animations** | Framer Motion |
| **Icons** | React Icons (Heroicons) |
| **Notifications** | React Hot Toast |

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

---

## 🔑 Demo Accounts

Use these credentials on the login page:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@eventify.com | admin123 |
| **Organizer** | sarah@eventify.com | organizer123 |
| **Attendee** | john@test.com | user123 |

---

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Navbar.jsx       # Navigation with glassmorphism
│   ├── Footer.jsx       # Site footer
│   └── EventCard.jsx    # Event card with animations
├── pages/               # Route-level page components
│   ├── HomePage.jsx     # Landing page with hero
│   ├── ExplorePage.jsx  # Search & filter events
│   ├── EventDetailPage.jsx  # Event details + booking
│   ├── CreateEventPage.jsx  # Event creation form
│   ├── DashboardPage.jsx    # Admin/Organizer analytics
│   ├── MyTicketsPage.jsx    # User's bookings
│   ├── MyEventsPage.jsx     # Organizer's events
│   ├── ProfilePage.jsx      # User profile
│   ├── WishlistPage.jsx     # Saved events
│   ├── NotificationsPage.jsx # Notification center
│   ├── LoginPage.jsx        # Authentication
│   └── RegisterPage.jsx     # Registration
├── store/
│   └── useStore.js      # Zustand global state
├── data/
│   └── mockData.js      # Mock users, events, bookings
├── App.jsx              # Routes & layout
├── main.jsx             # Entry point
└── index.css            # Design system & tokens
```

---

## 🎨 Design System

- **Theme**: Premium dark mode with purple/cyan accents
- **Fonts**: Space Grotesk (display) + Inter (body)
- **Effects**: Glassmorphism, gradient overlays, animated micro-interactions
- **Layout**: Responsive mobile-first grid system

---

## 🔜 Backend Integration (Coming Soon)

The frontend is built with a clean service layer ready for backend integration:
- **Node.js + Express.js** REST API
- **MongoDB** with Mongoose schemas
- **JWT Authentication** with role middleware
- **Stripe** payment integration
- **Cloudinary** for image uploads

---

## 📜 License

MIT License
