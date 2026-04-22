import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiOutlinePencil, HiOutlineCalendar } from 'react-icons/hi';
import useStore from '../store/useStore';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, updateProfile, logout } = useStore();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');

  if (!isAuthenticated) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>👤</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Login Required</h2>
          <button className="btn-primary" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateProfile({ name, bio });
    setEditing(false);
  };

  const getRoleBadge = (role) => {
    const m = { admin: 'badge-error', organizer: 'badge-accent', attendee: 'badge-success' };
    return m[role] || 'badge-accent';
  };

  return (
    <div className="page-container bg-grid">
      <div className="page-content" style={{ maxWidth: '700px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', marginBottom: '32px' }}>
            My <span className="gradient-text">Profile</span>
          </h1>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong"
          style={{ borderRadius: 'var(--radius-xl)', padding: '32px', marginBottom: '24px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '28px' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '20px',
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '32px', fontWeight: '800', color: 'white',
              flexShrink: 0,
            }}>
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              {editing ? (
                <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '8px' }} />
              ) : (
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: '700', marginBottom: '4px' }}>
                  {currentUser.name}
                </h2>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className={`badge ${getRoleBadge(currentUser.role)}`}>{currentUser.role}</span>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                  Joined {currentUser.createdAt}
                </span>
              </div>
            </div>
            <button onClick={() => editing ? handleSave() : setEditing(true)} className={editing ? 'btn-primary' : 'btn-secondary'} style={{ padding: '10px 20px' }}>
              {editing ? 'Save' : <><HiOutlinePencil size={16} /> Edit</>}
            </button>
          </div>

          {/* Info Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <InfoRow icon={<HiOutlineMail size={18} />} label="Email" value={currentUser.email} />
            <InfoRow icon={<HiOutlineUser size={18} />} label="Role" value={currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} />
            <InfoRow icon={<HiOutlineCalendar size={18} />} label="Member Since" value={currentUser.createdAt} />
            <div>
              <label style={{ display: 'block', marginBottom: '6px', color: 'var(--color-text-muted)', fontSize: '0.85rem', fontWeight: '500' }}>
                Bio
              </label>
              {editing ? (
                <textarea className="input-field" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} placeholder="Tell us about yourself..." style={{ resize: 'vertical' }} />
              ) : (
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {currentUser.bio || 'No bio added yet.'}
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}
        >
          <QuickAction label="My Tickets" emoji="🎟️" onClick={() => navigate('/my-tickets')} />
          <QuickAction label="My Events" emoji="📅" onClick={() => navigate('/my-events')} />
          <QuickAction label="Wishlist" emoji="❤️" onClick={() => navigate('/wishlist')} />
          <QuickAction label="Notifications" emoji="🔔" onClick={() => navigate('/notifications')} />
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: '24px', padding: '20px', borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.05)',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-error)', fontSize: '1rem', marginBottom: '8px' }}>
            Danger Zone
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '12px' }}>
            Log out or delete your account permanently.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn-danger" onClick={() => { logout(); navigate('/'); }}>
              Logout
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
    borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)',
    background: 'var(--color-bg-input)',
  }}>
    <div style={{ color: 'var(--color-accent)' }}>{icon}</div>
    <div>
      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', fontWeight: '500' }}>{label}</div>
      <div style={{ fontWeight: '500', fontSize: '0.95rem' }}>{value}</div>
    </div>
  </div>
);

const QuickAction = ({ label, emoji, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: '20px', borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-border)', background: 'var(--color-bg-card)',
      cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px',
      transition: 'all 0.2s', fontFamily: 'var(--font-body)',
    }}
    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-border-strong)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
  >
    <span style={{ fontSize: '1.5rem' }}>{emoji}</span>
    <span style={{ fontWeight: '600', fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>{label}</span>
  </button>
);

export default ProfilePage;
