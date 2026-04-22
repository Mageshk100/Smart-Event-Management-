import React from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone
} from 'react-icons/hi';
import { FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const FOOTER_LINKS = {
  Product: [
    { label: 'Features', to: '/explore' },
    { label: 'Pricing', to: '/explore' },
    { label: 'Events', to: '/explore' },
    { label: 'For Organizers', to: '/register' },
  ],
  Company: [
    { label: 'About Us', to: '/' },
    { label: 'Careers', to: '/' },
    { label: 'Blog', to: '/' },
    { label: 'Press', to: '/' },
  ],
  Support: [
    { label: 'Help Center', to: '/' },
    { label: 'Contact Us', to: '/' },
    { label: 'Privacy Policy', to: '/' },
    { label: 'Terms of Service', to: '/' },
  ],
};

const SOCIALS = [
  { icon: <FaTwitter />, href: '#', label: 'Twitter' },
  { icon: <FaInstagram />, href: '#', label: 'Instagram' },
  { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
  { icon: <FaGithub />, href: '#', label: 'GitHub' },
];

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--color-bg-secondary)',
      borderTop: '1px solid var(--color-border)',
      marginTop: '80px',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto', padding: '64px 24px 32px',
      }}>
        {/* Top Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '36px', height: '36px',
                background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', fontWeight: '800', color: 'white',
              }}>E</div>
              <span className="gradient-text" style={{
                fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: '700',
              }}>Eventify</span>
            </Link>
            <p style={{
              color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.7',
              maxWidth: '280px',
            }}>
              Your premier event management platform. Discover, create, and experience unforgettable events.
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: '36px', height: '36px', borderRadius: '10px',
                    border: '1px solid var(--color-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--color-text-muted)', fontSize: '16px',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)'; e.currentTarget.style.background = 'rgba(139,92,246,0.1)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.background = 'transparent'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 style={{
                fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: '600',
                marginBottom: '16px', color: 'var(--color-text-primary)',
              }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      style={{
                        color: 'var(--color-text-muted)', fontSize: '0.9rem',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
                      onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: '600',
              marginBottom: '16px', color: 'var(--color-text-primary)',
            }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                <HiOutlineMail size={16} style={{ color: 'var(--color-accent)' }} />
                hello@eventify.com
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                <HiOutlinePhone size={16} style={{ color: 'var(--color-accent)' }} />
                +1 (555) 123-4567
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                <HiOutlineLocationMarker size={16} style={{ color: 'var(--color-accent)' }} />
                San Francisco, CA
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--color-border)', paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '12px',
        }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            © 2025 Eventify. All rights reserved.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            Made with 💜 for event lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
