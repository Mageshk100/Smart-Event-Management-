import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineBell, HiOutlineCheck, HiOutlineCheckCircle, HiOutlineInformationCircle } from 'react-icons/hi';
import useStore from '../store/useStore';

const NotificationsPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, getUserNotifications, markNotificationRead } = useStore();

  if (!isAuthenticated) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔔</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Login Required</h2>
          <button className="btn-primary" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    );
  }

  const notifications = getUserNotifications();

  const getIcon = (type) => {
    if (type === 'success') return <HiOutlineCheckCircle size={22} style={{ color: 'var(--color-success)' }} />;
    return <HiOutlineInformationCircle size={22} style={{ color: 'var(--color-accent)' }} />;
  };

  return (
    <div className="page-container bg-grid">
      <div className="page-content" style={{ maxWidth: '700px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>
            <span className="gradient-text">Notifications</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
            Stay up to date with your events
          </p>
        </motion.div>

        {notifications.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {notifications.map((notif, i) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => markNotificationRead(notif.id)}
                style={{
                  padding: '16px 20px', borderRadius: 'var(--radius-md)',
                  border: `1px solid ${notif.read ? 'var(--color-border)' : 'var(--color-border-strong)'}`,
                  background: notif.read ? 'var(--color-bg-card)' : 'rgba(139,92,246,0.05)',
                  display: 'flex', alignItems: 'center', gap: '14px',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-bg-card-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.background = notif.read ? 'var(--color-bg-card)' : 'rgba(139,92,246,0.05)'}
              >
                {getIcon(notif.type)}
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.92rem', fontWeight: notif.read ? '400' : '600', lineHeight: '1.4' }}>
                    {notif.message}
                  </p>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>{notif.createdAt}</span>
                </div>
                {!notif.read && (
                  <div style={{
                    width: '10px', height: '10px', borderRadius: '50%',
                    background: 'var(--color-accent)', flexShrink: 0,
                  }} />
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔕</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>
              No notifications
            </h3>
            <p style={{ color: 'var(--color-text-muted)' }}>You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
