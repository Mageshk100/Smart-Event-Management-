import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlinePlusCircle, HiOutlinePencil, HiOutlineTrash, HiOutlineEye } from 'react-icons/hi';
import useStore from '../store/useStore';

const MyEventsPage = () => {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, events, deleteEvent } = useStore();

  if (!isAuthenticated) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔒</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Login Required</h2>
          <button className="btn-primary" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    );
  }

  const myEvents = events.filter(e => e.organizerId === currentUser.id);

  return (
    <div className="page-container bg-grid">
      <div className="page-content" style={{ maxWidth: '1000px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', marginBottom: '4px' }}>
                My <span className="gradient-text">Events</span>
              </h1>
              <p style={{ color: 'var(--color-text-secondary)' }}>Manage and track your events</p>
            </div>
            <button className="btn-primary" onClick={() => navigate('/create-event')}>
              <HiOutlinePlusCircle size={18} /> Create Event
            </button>
          </div>
        </motion.div>

        {myEvents.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {myEvents.map((event, i) => {
              const occupancy = Math.round((event.ticketsSold / event.capacity) * 100);
              const revenue = event.ticketsSold * event.price;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    padding: '20px 24px', borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--color-border)', background: 'var(--color-bg-card)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    gap: '16px', flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                      <span className={`badge ${event.status === 'published' ? 'badge-success' : 'badge-warning'}`}>
                        {event.status}
                      </span>
                      <span className="badge badge-accent">{event.category}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: '700', marginBottom: '4px' }}>
                      {event.title}
                    </h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • {event.venue}
                    </p>
                  </div>

                  {/* Stats */}
                  <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: '600' }}>
                        Tickets
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: '700' }}>
                        {event.ticketsSold}/{event.capacity}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: '600' }}>
                        Revenue
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-success)' }}>
                        ${revenue.toLocaleString()}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <IconBtn icon={<HiOutlineEye size={16} />} onClick={() => navigate(`/event/${event.id}`)} />
                      <IconBtn icon={<HiOutlineTrash size={16} />} onClick={() => deleteEvent(event.id)} danger />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>📅</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>No events yet</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>Create your first event to get started!</p>
            <button className="btn-primary" onClick={() => navigate('/create-event')}>
              <HiOutlinePlusCircle size={18} /> Create Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const IconBtn = ({ icon, onClick, danger }) => (
  <button
    onClick={onClick}
    style={{
      width: '36px', height: '36px', borderRadius: '10px',
      background: danger ? 'rgba(239,68,68,0.1)' : 'rgba(139,92,246,0.1)',
      border: `1px solid ${danger ? 'rgba(239,68,68,0.2)' : 'var(--color-border)'}`,
      color: danger ? 'var(--color-error)' : 'var(--color-accent)',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'all 0.2s',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = danger ? 'rgba(239,68,68,0.2)' : 'rgba(139,92,246,0.2)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = danger ? 'rgba(239,68,68,0.1)' : 'rgba(139,92,246,0.1)';
    }}
  >
    {icon}
  </button>
);

export default MyEventsPage;
