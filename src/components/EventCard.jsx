import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineHeart,
  HiOutlineStar, HiOutlineTicket, HiOutlineGlobe
} from 'react-icons/hi';
import useStore from '../store/useStore';

const EventCard = ({ event, index = 0 }) => {
  const navigate = useNavigate();
  const { isAuthenticated, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(event.id);

  const occupancy = Math.round((event.ticketsSold / event.capacity) * 100);
  const isSoldOut = occupancy >= 100;

  const gradients = [
    'linear-gradient(135deg, #667eea33, #764ba233)',
    'linear-gradient(135deg, #f093fb33, #f5576c33)',
    'linear-gradient(135deg, #4facfe33, #00f2fe33)',
    'linear-gradient(135deg, #43e97b33, #38f9d733)',
    'linear-gradient(135deg, #fa709a33, #fee14033)',
    'linear-gradient(135deg, #a18cd133, #fbc2eb33)',
    'linear-gradient(135deg, #fccb9033, #d57eeb33)',
    'linear-gradient(135deg, #e0c3fc33, #8ec5fc33)',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/event/${event.id}`)}
      style={{
        background: gradients[index % gradients.length],
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border-strong)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Banner */}
      <div style={{
        height: '180px',
        background: gradients[index % gradients.length].replace('33', '66'),
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Category icon */}
        <div style={{
          width: '64px', height: '64px', borderRadius: '16px',
          background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '28px',
        }}>
          {getCategoryEmoji(event.category)}
        </div>

        {/* Badges */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px',
          display: 'flex', gap: '6px',
        }}>
          {event.featured && (
            <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>
              ⭐ Featured
            </span>
          )}
          {event.isOnline && (
            <span className="badge badge-accent" style={{ fontSize: '0.7rem' }}>
              <HiOutlineGlobe size={12} style={{ marginRight: '4px' }} /> Online
            </span>
          )}
        </div>

        {/* Wishlist */}
        {isAuthenticated && (
          <button
            onClick={(e) => { e.stopPropagation(); toggleWishlist(event.id); }}
            style={{
              position: 'absolute', top: '12px', right: '12px',
              width: '36px', height: '36px', borderRadius: '10px',
              background: wishlisted ? 'rgba(244,63,94,0.9)' : 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(8px)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', transition: 'all 0.2s',
            }}
          >
            <HiOutlineHeart size={18} style={{ fill: wishlisted ? 'white' : 'none' }} />
          </button>
        )}

        {/* Price Tag */}
        <div style={{
          position: 'absolute', bottom: '12px', right: '12px',
          padding: '6px 14px', borderRadius: '10px',
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
          color: 'white', fontWeight: '700', fontSize: '1rem',
        }}>
          {event.price === 0 ? 'Free' : `$${event.price}`}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px' }}>
        {/* Category */}
        <span style={{
          color: 'var(--color-accent)', fontSize: '0.78rem', fontWeight: '600',
          textTransform: 'uppercase', letterSpacing: '0.05em',
        }}>
          {event.category}
        </span>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: '700',
          marginTop: '6px', marginBottom: '12px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: '1.3',
        }}>
          {event.title}
        </h3>

        {/* Meta */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <HiOutlineCalendar size={15} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <HiOutlineLocationMarker size={15} style={{ color: 'var(--color-accent-secondary)', flexShrink: 0 }} />
            <span style={{
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {event.venue}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          paddingTop: '12px', borderTop: '1px solid var(--color-border)',
        }}>
          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <HiOutlineStar size={15} style={{ color: '#eab308', fill: '#eab308' }} />
            <span style={{ fontWeight: '600', fontSize: '0.85rem' }}>{event.rating}</span>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>
              ({event.totalReviews})
            </span>
          </div>

          {/* Capacity bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HiOutlineTicket size={14} style={{ color: 'var(--color-text-muted)' }} />
            <div style={{
              width: '60px', height: '4px', borderRadius: '4px',
              background: 'var(--color-bg-secondary)',
              overflow: 'hidden',
            }}>
              <div style={{
                width: `${Math.min(occupancy, 100)}%`, height: '100%',
                borderRadius: '4px',
                background: isSoldOut ? 'var(--color-error)' : occupancy > 80 ? 'var(--color-warning)' : 'var(--color-success)',
                transition: 'width 0.5s ease',
              }} />
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: '500' }}>
              {isSoldOut ? 'Sold out' : `${occupancy}%`}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const getCategoryEmoji = (category) => {
  const map = {
    'Technology': '💻',
    'Music': '🎵',
    'Business': '💼',
    'Sports': '⚽',
    'Art & Culture': '🎨',
    'Food & Drink': '🍕',
    'Health': '🧘',
    'Education': '📚',
    'Networking': '🤝',
    'Community': '🌍',
  };
  return map[category] || '🎉';
};

export default EventCard;
