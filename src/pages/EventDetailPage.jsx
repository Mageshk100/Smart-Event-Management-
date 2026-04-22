import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineClock,
  HiOutlineUserGroup, HiOutlineTicket, HiOutlineHeart, HiOutlineStar,
  HiOutlineGlobe, HiOutlineShare, HiOutlineArrowLeft, HiOutlineMinus, HiOutlinePlus
} from 'react-icons/hi';
import useStore from '../store/useStore';
import toast from 'react-hot-toast';

const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getEventById, isAuthenticated, currentUser,
    toggleWishlist, isInWishlist, createBooking,
    getEventReviews, addReview,
  } = useStore();

  const event = getEventById(id);
  const reviews = getEventReviews(id);
  const wishlisted = isInWishlist(id);

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showBooking, setShowBooking] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [activeTab, setActiveTab] = useState('details');

  if (!event) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>😕</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Event Not Found</h2>
          <button className="btn-primary" onClick={() => navigate('/explore')}>Back to Events</button>
        </div>
      </div>
    );
  }

  const occupancy = Math.round((event.ticketsSold / event.capacity) * 100);

  const handleBook = () => {
    if (!isAuthenticated) { toast.error('Please login to book tickets'); navigate('/login'); return; }
    if (!selectedTicket) { toast.error('Please select a ticket type'); return; }
    const booking = createBooking(event.id, selectedTicket, quantity);
    if (booking) { setShowBooking(false); setSelectedTicket(null); setQuantity(1); }
  };

  const handleReview = (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error('Please login to leave a review'); return; }
    addReview(event.id, reviewRating, reviewText);
    setReviewText(''); setReviewRating(5);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const gradients = [
    'linear-gradient(135deg, #667eea55, #764ba255)',
    'linear-gradient(135deg, #f093fb55, #f5576c55)',
    'linear-gradient(135deg, #4facfe55, #00f2fe55)',
    'linear-gradient(135deg, #43e97b55, #38f9d755)',
  ];
  const bgGrad = gradients[Math.abs(event.id.charCodeAt(1)) % gradients.length];

  return (
    <div className="page-container">
      {/* Hero Banner */}
      <div style={{
        height: '340px',
        background: bgGrad,
        position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to bottom, transparent 40%, var(--color-bg-primary))',
        }} />
        <div style={{ fontSize: '5rem', position: 'relative', zIndex: 1 }}>
          {getCategoryEmoji(event.category)}
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            position: 'absolute', top: '100px', left: '24px', zIndex: 2,
            width: '42px', height: '42px', borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.2s',
          }}
          className="glass"
        >
          <HiOutlineArrowLeft size={20} style={{ color: 'var(--color-text-primary)' }} />
        </button>

        {/* Action buttons */}
        <div style={{
          position: 'absolute', top: '100px', right: '24px', zIndex: 2,
          display: 'flex', gap: '8px',
        }}>
          <button onClick={handleShare} className="glass" style={{
            width: '42px', height: '42px', borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <HiOutlineShare size={18} style={{ color: 'var(--color-text-primary)' }} />
          </button>
          {isAuthenticated && (
            <button onClick={() => toggleWishlist(event.id)} style={{
              width: '42px', height: '42px', borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', background: wishlisted ? 'rgba(244,63,94,0.9)' : undefined,
              border: wishlisted ? 'none' : undefined,
            }} className={wishlisted ? '' : 'glass'}>
              <HiOutlineHeart size={18} style={{ color: wishlisted ? 'white' : 'var(--color-text-primary)', fill: wishlisted ? 'white' : 'none' }} />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 380px',
          gap: '32px', marginTop: '-60px', position: 'relative', zIndex: 2,
        }} className="event-detail-grid">
          {/* Left: Details */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {/* Badges */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <span className="badge badge-accent">{event.category}</span>
              {event.featured && <span className="badge badge-warning">⭐ Featured</span>}
              {event.isOnline && <span className="badge badge-accent"><HiOutlineGlobe size={12} style={{ marginRight: '4px' }} /> Online</span>}
              {event.price === 0 && <span className="badge badge-success">Free</span>}
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: '800', lineHeight: '1.2', marginBottom: '16px',
            }}>
              {event.title}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1, 2, 3, 4, 5].map(s => (
                  <HiOutlineStar key={s} size={16} style={{
                    color: s <= Math.round(event.rating) ? '#eab308' : 'var(--color-text-muted)',
                    fill: s <= Math.round(event.rating) ? '#eab308' : 'none',
                  }} />
                ))}
              </div>
              <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{event.rating}</span>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>({event.totalReviews} reviews)</span>
            </div>

            {/* Meta Cards */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px', marginBottom: '32px',
            }}>
              <MetaCard icon={<HiOutlineCalendar size={20} />} label="Date" value={new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} />
              <MetaCard icon={<HiOutlineClock size={20} />} label="Time" value={`${event.time} - ${event.endTime}`} />
              <MetaCard icon={<HiOutlineLocationMarker size={20} />} label="Venue" value={event.venue} />
              <MetaCard icon={<HiOutlineUserGroup size={20} />} label="Capacity" value={`${event.ticketsSold} / ${event.capacity} (${occupancy}% filled)`} />
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', borderBottom: '1px solid var(--color-border)', paddingBottom: '0' }}>
              {['details', 'reviews'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '10px 20px',
                    background: 'transparent', border: 'none',
                    borderBottom: `2px solid ${activeTab === tab ? 'var(--color-accent)' : 'transparent'}`,
                    color: activeTab === tab ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer',
                    fontFamily: 'var(--font-body)', transition: 'all 0.2s',
                    textTransform: 'capitalize',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'details' ? (
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '12px' }}>About This Event</h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8', fontSize: '0.95rem', marginBottom: '24px' }}>
                  {event.description}
                </p>
                {event.tags && (
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', marginBottom: '10px' }}>Tags</h4>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {event.tags.map(tag => (
                        <span key={tag} className="badge badge-accent">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div style={{ marginTop: '24px', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg-card)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: '700', color: 'white' }}>
                      {event.organizerName?.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>Organized by</div>
                      <div style={{ color: 'var(--color-accent)', fontWeight: '500', fontSize: '0.9rem' }}>{event.organizerName}</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {/* Add Review */}
                {isAuthenticated && (
                  <form onSubmit={handleReview} style={{ marginBottom: '32px', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg-card)' }}>
                    <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Leave a Review</h4>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                      {[1, 2, 3, 4, 5].map(s => (
                        <button key={s} type="button" onClick={() => setReviewRating(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}>
                          <HiOutlineStar size={24} style={{ color: s <= reviewRating ? '#eab308' : 'var(--color-text-muted)', fill: s <= reviewRating ? '#eab308' : 'none' }} />
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={reviewText} onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Share your experience..."
                      className="input-field"
                      rows={3}
                      required
                      style={{ resize: 'vertical', marginBottom: '12px' }}
                    />
                    <button type="submit" className="btn-primary" style={{ padding: '10px 24px' }}>Submit Review</button>
                  </form>
                )}

                {/* Reviews List */}
                {reviews.length > 0 ? reviews.map(r => (
                  <div key={r.id} style={{ padding: '16px 0', borderBottom: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '14px' }}>
                          {r.userName?.charAt(0)}
                        </div>
                        <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{r.userName}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '2px' }}>
                        {[1, 2, 3, 4, 5].map(s => (
                          <HiOutlineStar key={s} size={14} style={{ color: s <= r.rating ? '#eab308' : 'var(--color-text-muted)', fill: s <= r.rating ? '#eab308' : 'none' }} />
                        ))}
                      </div>
                    </div>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{r.comment}</p>
                  </div>
                )) : (
                  <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '40px 0' }}>No reviews yet. Be the first!</p>
                )}
              </div>
            )}
          </motion.div>

          {/* Right: Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="glass-strong" style={{
              borderRadius: 'var(--radius-lg)', padding: '28px',
              position: 'sticky', top: '96px',
            }}>
              {/* Price */}
              <div style={{ marginBottom: '20px' }}>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Starting from</span>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800' }}>
                  {event.price === 0 ? (
                    <span style={{ color: 'var(--color-success)' }}>Free</span>
                  ) : (
                    <span className="gradient-text">${event.price}</span>
                  )}
                </div>
              </div>

              {/* Ticket Selection */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600', fontSize: '0.9rem' }}>
                  Select Ticket
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {event.ticketTypes.map(ticket => (
                    <button
                      key={ticket.name}
                      onClick={() => ticket.available > 0 && setSelectedTicket(ticket.name)}
                      disabled={ticket.available === 0}
                      style={{
                        padding: '14px 16px', borderRadius: 'var(--radius-md)',
                        border: `2px solid ${selectedTicket === ticket.name ? 'var(--color-accent)' : 'var(--color-border)'}`,
                        background: selectedTicket === ticket.name ? 'rgba(139,92,246,0.1)' : 'var(--color-bg-input)',
                        cursor: ticket.available > 0 ? 'pointer' : 'not-allowed',
                        opacity: ticket.available === 0 ? 0.5 : 1,
                        textAlign: 'left', transition: 'all 0.2s',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-body)' }}>
                          {ticket.name}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '2px', fontFamily: 'var(--font-body)' }}>
                          {ticket.available === 0 ? 'Sold out' : `${ticket.available} left`}
                        </div>
                      </div>
                      <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)' }}>
                        {ticket.price === 0 ? 'Free' : `$${ticket.price}`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              {selectedTicket && (
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9rem' }}>
                    Quantity
                  </label>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '16px',
                    padding: '8px 16px', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)', background: 'var(--color-bg-input)',
                    width: 'fit-content',
                  }}>
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{
                      width: '32px', height: '32px', borderRadius: '8px',
                      background: 'rgba(139,92,246,0.1)', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--color-accent)',
                    }}>
                      <HiOutlineMinus size={16} />
                    </button>
                    <span style={{ fontWeight: '700', fontSize: '1.1rem', minWidth: '24px', textAlign: 'center' }}>{quantity}</span>
                    <button onClick={() => setQuantity(Math.min(10, quantity + 1))} style={{
                      width: '32px', height: '32px', borderRadius: '8px',
                      background: 'rgba(139,92,246,0.1)', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--color-accent)',
                    }}>
                      <HiOutlinePlus size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Total */}
              {selectedTicket && (
                <div style={{
                  padding: '14px 0', borderTop: '1px solid var(--color-border)',
                  marginBottom: '16px', display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <span style={{ color: 'var(--color-text-secondary)', fontWeight: '500' }}>Total</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: '800' }} className="gradient-text">
                    ${(event.ticketTypes.find(t => t.name === selectedTicket)?.price || 0) * quantity}
                  </span>
                </div>
              )}

              <button
                className="btn-primary"
                onClick={handleBook}
                style={{ width: '100%', padding: '14px' }}
              >
                <HiOutlineTicket size={18} />
                {selectedTicket ? 'Book Now' : 'Select a Ticket'}
              </button>

              {/* Capacity indicator */}
              <div style={{ marginTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Capacity</span>
                  <span style={{ color: 'var(--color-text-secondary)', fontWeight: '600' }}>{occupancy}% filled</span>
                </div>
                <div style={{ width: '100%', height: '6px', borderRadius: '6px', background: 'var(--color-bg-secondary)', overflow: 'hidden' }}>
                  <div style={{
                    width: `${occupancy}%`, height: '100%', borderRadius: '6px',
                    background: occupancy > 90 ? 'var(--color-error)' : occupancy > 70 ? 'var(--color-warning)' : 'linear-gradient(90deg, var(--color-accent), var(--color-accent-secondary))',
                    transition: 'width 0.5s ease',
                  }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .event-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

const MetaCard = ({ icon, label, value }) => (
  <div style={{
    padding: '14px 16px', borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)', background: 'var(--color-bg-card)',
    display: 'flex', alignItems: 'flex-start', gap: '12px',
  }}>
    <div style={{ color: 'var(--color-accent)', marginTop: '2px' }}>{icon}</div>
    <div>
      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', fontWeight: '500', marginBottom: '2px' }}>{label}</div>
      <div style={{ fontWeight: '600', fontSize: '0.88rem', lineHeight: '1.3' }}>{value}</div>
    </div>
  </div>
);

const getCategoryEmoji = (category) => {
  const map = {
    'Technology': '💻', 'Music': '🎵', 'Business': '💼', 'Sports': '⚽',
    'Art & Culture': '🎨', 'Food & Drink': '🍕', 'Health': '🧘',
    'Education': '📚', 'Networking': '🤝', 'Community': '🌍',
  };
  return map[category] || '🎉';
};

export default EventDetailPage;
