import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';
import EventCard from '../components/EventCard';

const WishlistPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, getWishlistEvents } = useStore();

  if (!isAuthenticated) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>❤️</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Login Required</h2>
          <button className="btn-primary" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    );
  }

  const wishlistEvents = getWishlistEvents();

  return (
    <div className="page-container bg-grid">
      <div className="page-content">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>
            My <span className="gradient-text-warm">Wishlist</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
            Events you've saved for later
          </p>
        </motion.div>

        {wishlistEvents.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {wishlistEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>💜</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>
              Your wishlist is empty
            </h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>
              Browse events and tap the heart icon to save them
            </p>
            <button className="btn-primary" onClick={() => navigate('/explore')}>
              Explore Events
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
