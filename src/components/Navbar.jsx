import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineTicket, HiOutlineCalendar, HiOutlineBell,
  HiOutlineUser, HiOutlineLogout, HiOutlineMenu, HiOutlineX,
  HiOutlineSearch, HiOutlineHeart, HiOutlineViewGrid, HiOutlineCog
} from 'react-icons/hi';
import useStore from '../store/useStore';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, isAuthenticated, logout, getUnreadCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);

  const unreadCount = getUnreadCount();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleBadge = (role) => {
    const colors = {
      admin: 'badge-error',
      organizer: 'badge-accent',
      attendee: 'badge-success',
    };
    return colors[role] || 'badge-accent';
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong' : 'glass'
      }`}
      style={{ height: '72px' }}
    >
      <div style={{
        maxWidth: '1320px', margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '100%',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', fontWeight: '800', color: 'white',
          }}>
            E
          </div>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: '700',
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Eventify
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '32px',
        }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontSize: '0.95rem', fontWeight: '500',
                color: location.pathname === link.to ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                transition: 'color 0.2s',
                position: 'relative',
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--color-accent-hover)'}
              onMouseLeave={(e) => e.target.style.color = location.pathname === link.to ? 'var(--color-accent)' : 'var(--color-text-secondary)'}
            >
              {link.label}
              {location.pathname === link.to && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute', bottom: '-4px', left: 0, right: 0,
                    height: '2px', background: 'var(--color-accent)', borderRadius: '2px',
                  }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Search Icon */}
          <button
            onClick={() => navigate('/explore')}
            style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: 'transparent', border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
          >
            <HiOutlineSearch size={18} />
          </button>

          {isAuthenticated ? (
            <>
              {/* Wishlist */}
              <button
                onClick={() => navigate('/wishlist')}
                style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'transparent', border: '1px solid var(--color-border)',
                  color: 'var(--color-text-secondary)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#f43f5e'; e.currentTarget.style.color = '#f43f5e'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
              >
                <HiOutlineHeart size={18} />
              </button>

              {/* Notifications */}
              <button
                onClick={() => navigate('/notifications')}
                style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'transparent', border: '1px solid var(--color-border)',
                  color: 'var(--color-text-secondary)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s', position: 'relative',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
              >
                <HiOutlineBell size={18} />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute', top: '-4px', right: '-4px',
                    width: '18px', height: '18px', borderRadius: '50%',
                    background: '#f43f5e', color: 'white', fontSize: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: '700',
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Profile Dropdown */}
              <div ref={profileRef} style={{ position: 'relative' }}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  style={{
                    width: '40px', height: '40px', borderRadius: '12px',
                    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                    border: '2px solid rgba(139, 92, 246, 0.4)',
                    color: 'white', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: '700', fontSize: '16px',
                    transition: 'all 0.2s',
                  }}
                >
                  {currentUser?.name?.charAt(0).toUpperCase()}
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                        width: '260px', borderRadius: '16px', overflow: 'hidden',
                      }}
                      className="glass-strong"
                    >
                      {/* User Info */}
                      <div style={{
                        padding: '16px', borderBottom: '1px solid var(--color-border)',
                        display: 'flex', alignItems: 'center', gap: '12px',
                      }}>
                        <div style={{
                          width: '44px', height: '44px', borderRadius: '12px',
                          background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '18px', fontWeight: '700', color: 'white',
                        }}>
                          {currentUser?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{currentUser?.name}</div>
                          <span className={`badge ${getRoleBadge(currentUser?.role)}`} style={{ marginTop: '4px' }}>
                            {currentUser?.role}
                          </span>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <div style={{ padding: '8px' }}>
                        {(currentUser?.role === 'admin' || currentUser?.role === 'organizer') && (
                          <DropdownItem icon={<HiOutlineViewGrid size={18} />} label="Dashboard" onClick={() => navigate('/dashboard')} />
                        )}
                        <DropdownItem icon={<HiOutlineTicket size={18} />} label="My Tickets" onClick={() => navigate('/my-tickets')} />
                        <DropdownItem icon={<HiOutlineCalendar size={18} />} label="My Events" onClick={() => navigate('/my-events')} />
                        <DropdownItem icon={<HiOutlineUser size={18} />} label="Profile" onClick={() => navigate('/profile')} />
                        <DropdownItem icon={<HiOutlineCog size={18} />} label="Settings" onClick={() => navigate('/profile')} />
                        <div style={{ height: '1px', background: 'var(--color-border)', margin: '4px 0' }} />
                        <DropdownItem icon={<HiOutlineLogout size={18} />} label="Logout" onClick={handleLogout} danger />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-secondary" onClick={() => navigate('/login')} style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                Log In
              </button>
              <button className="btn-primary" onClick={() => navigate('/register')} style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none', width: '40px', height: '40px', borderRadius: '10px',
              background: 'transparent', border: '1px solid var(--color-border)',
              color: 'var(--color-text-primary)', cursor: 'pointer',
              alignItems: 'center', justifyContent: 'center',
            }}
            className="mobile-burger"
          >
            {mobileOpen ? <HiOutlineX size={20} /> : <HiOutlineMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="glass-strong"
            style={{ overflow: 'hidden', borderTop: '1px solid var(--color-border)' }}
          >
            <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {NAV_LINKS.map(link => (
                <Link key={link.to} to={link.to} style={{
                  fontSize: '1rem', fontWeight: '500', padding: '8px 0',
                  color: location.pathname === link.to ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                }}>
                  {link.label}
                </Link>
              ))}
              {!isAuthenticated && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                  <button className="btn-secondary" onClick={() => navigate('/login')} style={{ flex: 1 }}>
                    Log In
                  </button>
                  <button className="btn-primary" onClick={() => navigate('/register')} style={{ flex: 1 }}>
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-burger { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
};

const DropdownItem = ({ icon, label, onClick, danger }) => (
  <button
    onClick={onClick}
    style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
      padding: '10px 12px', borderRadius: '10px', background: 'transparent',
      border: 'none', cursor: 'pointer',
      color: danger ? 'var(--color-error)' : 'var(--color-text-secondary)',
      fontSize: '0.9rem', fontWeight: '500', fontFamily: 'var(--font-body)',
      transition: 'all 0.15s',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = danger ? 'rgba(239,68,68,0.1)' : 'rgba(139,92,246,0.1)';
      e.currentTarget.style.color = danger ? 'var(--color-error)' : 'var(--color-text-primary)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.color = danger ? 'var(--color-error)' : 'var(--color-text-secondary)';
    }}
  >
    {icon}
    {label}
  </button>
);

export default Navbar;
