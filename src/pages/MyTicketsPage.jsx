import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineTicket, HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineQrcode, HiOutlineXCircle } from 'react-icons/hi';
import useStore from '../store/useStore';

const MyTicketsPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, getUserBookings, getEventById, cancelBooking } = useStore();

  if (!isAuthenticated) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🎟️</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Login Required</h2>
          <button className="btn-primary" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    );
  }

  const bookings = getUserBookings();

  return (
    <div className="page-container bg-grid">
      <div className="page-content" style={{ maxWidth: '900px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>
            My <span className="gradient-text">Tickets</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
            Manage your event bookings
          </p>
        </motion.div>

        {bookings.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {bookings.map((booking, i) => {
              const event = getEventById(booking.eventId);
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                    border: '1px solid var(--color-border)', background: 'var(--color-bg-card)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'stretch' }} className="ticket-card">
                    {/* Left: Ticket style */}
                    <div style={{
                      width: '120px', minHeight: '100%',
                      background: booking.status === 'cancelled'
                        ? 'linear-gradient(135deg, #374151, #1f2937)'
                        : 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center',
                      justifyContent: 'center', padding: '20px 10px', flexShrink: 0,
                    }}>
                      <HiOutlineQrcode size={40} style={{ color: 'white', marginBottom: '8px' }} />
                      <span style={{
                        color: 'white', fontSize: '0.7rem', fontWeight: '700',
                        fontFamily: 'monospace', textAlign: 'center', wordBreak: 'break-all',
                      }}>
                        {booking.ticketCode}
                      </span>
                    </div>

                    {/* Right: Details */}
                    <div style={{ flex: 1, padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                          <span className={`badge ${booking.status === 'confirmed' ? 'badge-success' : 'badge-error'}`}>
                            {booking.status}
                          </span>
                          <span className="badge badge-accent">{booking.ticketType}</span>
                        </div>
                        <h3
                          style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: '700', marginBottom: '8px', cursor: 'pointer' }}
                          onClick={() => navigate(`/event/${booking.eventId}`)}
                        >
                          {booking.eventTitle}
                        </h3>
                        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                            <HiOutlineCalendar size={14} style={{ color: 'var(--color-accent)' }} />
                            {booking.bookedAt}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                            <HiOutlineTicket size={14} style={{ color: 'var(--color-accent)' }} />
                            Qty: {booking.quantity}
                          </div>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: '800' }}>
                          {booking.totalPrice === 0 ? (
                            <span style={{ color: 'var(--color-success)' }}>Free</span>
                          ) : (
                            <span className="gradient-text">${booking.totalPrice}</span>
                          )}
                        </div>
                        {booking.status === 'confirmed' && (
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            style={{
                              marginTop: '8px', padding: '6px 14px', borderRadius: '8px',
                              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                              color: 'var(--color-error)', fontSize: '0.78rem', fontWeight: '600',
                              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px',
                              fontFamily: 'var(--font-body)',
                            }}
                          >
                            <HiOutlineXCircle size={14} /> Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🎫</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>No tickets yet</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>Explore events and grab your first ticket!</p>
            <button className="btn-primary" onClick={() => navigate('/explore')}>Explore Events</button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .ticket-card { flex-direction: column !important; }
          .ticket-card > div:first-child { width: 100% !important; min-height: auto !important; padding: 16px !important; flex-direction: row !important; }
        }
      `}</style>
    </div>
  );
};

export default MyTicketsPage;
