import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineCalendar, HiOutlineTicket, HiOutlineGlobe, HiOutlineStar,
  HiOutlineUserGroup, HiOutlineLightningBolt, HiOutlineShieldCheck,
  HiOutlineArrowRight, HiOutlineSparkles
} from 'react-icons/hi';
import useStore from '../store/useStore';
import EventCard from '../components/EventCard';

const STATS = [
  { label: 'Events Hosted', value: '12K+', icon: <HiOutlineCalendar size={24} /> },
  { label: 'Tickets Sold', value: '2.4M', icon: <HiOutlineTicket size={24} /> },
  { label: 'Active Users', value: '350K+', icon: <HiOutlineUserGroup size={24} /> },
  { label: 'Countries', value: '48', icon: <HiOutlineGlobe size={24} /> },
];

const FEATURES = [
  {
    icon: <HiOutlineLightningBolt size={28} />,
    title: 'Lightning Fast Setup',
    desc: 'Create and launch your event in under 5 minutes with our intuitive event builder.',
    gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
  },
  {
    icon: <HiOutlineTicket size={28} />,
    title: 'Smart Ticketing',
    desc: 'Multiple ticket tiers, QR codes, capacity management, and real-time analytics.',
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  {
    icon: <HiOutlineShieldCheck size={28} />,
    title: 'Secure Payments',
    desc: 'End-to-end encrypted transactions with Stripe integration and instant refund support.',
    gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
  },
  {
    icon: <HiOutlineSparkles size={28} />,
    title: 'AI Recommendations',
    desc: 'Personalized event suggestions powered by machine learning based on your preferences.',
    gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
  },
];

const HomePage = () => {
  const navigate = useNavigate();
  const { getFeaturedEvents, isAuthenticated } = useStore();
  const featuredEvents = getFeaturedEvents().slice(0, 4);

  return (
    <div className="page-container bg-grid">
      {/* ===== HERO ===== */}
      <section style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
        padding: '40px 24px',
      }}>
        {/* Background Orbs */}
        <div style={{
          position: 'absolute', top: '-100px', left: '-100px',
          width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)',
          filter: 'blur(60px)', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-150px', right: '-100px',
          width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.12), transparent 70%)',
          filter: 'blur(60px)', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: '30%', right: '20%',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(244,63,94,0.08), transparent 70%)',
          filter: 'blur(40px)', pointerEvents: 'none',
        }} />

        <div style={{
          textAlign: 'center', maxWidth: '800px', position: 'relative', zIndex: 1,
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge badge-accent" style={{
              marginBottom: '24px', display: 'inline-flex',
              fontSize: '0.8rem', padding: '6px 16px',
            }}>
              ✨ The #1 Event Management Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: '800',
              lineHeight: '1.1',
              marginBottom: '24px',
            }}
          >
            Discover & Create{' '}
            <span className="gradient-text">Unforgettable</span>{' '}
            Events
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--color-text-secondary)',
              lineHeight: '1.7',
              maxWidth: '600px',
              margin: '0 auto 40px',
            }}
          >
            From intimate workshops to massive festivals — Eventify gives you the tools
            to create, manage, and experience events that leave a lasting impression.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}
          >
            <button className="btn-primary" onClick={() => navigate('/explore')} style={{
              padding: '16px 36px', fontSize: '1.05rem',
            }}>
              Explore Events <HiOutlineArrowRight size={18} />
            </button>
            {!isAuthenticated && (
              <button className="btn-secondary" onClick={() => navigate('/register')} style={{
                padding: '16px 36px', fontSize: '1.05rem',
              }}>
                Start Organizing
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={{
        maxWidth: '1100px', margin: '-40px auto 0', padding: '0 24px',
        position: 'relative', zIndex: 2,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0', borderRadius: 'var(--radius-xl)', overflow: 'hidden',
          }}
        >
          {STATS.map((stat, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '32px 20px',
              borderRight: i < STATS.length - 1 ? '1px solid var(--color-border)' : 'none',
            }}>
              <div style={{
                color: 'var(--color-accent)', marginBottom: '12px',
                display: 'flex', justifyContent: 'center',
              }}>
                {stat.icon}
              </div>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800',
              }}>
                {stat.value}
              </div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ===== FEATURED EVENTS ===== */}
      <section style={{
        maxWidth: '1280px', margin: '0 auto', padding: '96px 24px',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <span className="badge badge-accent" style={{ marginBottom: '12px', display: 'inline-flex' }}>
            🔥 Trending Now
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            fontWeight: '800', marginBottom: '12px',
          }}>
            Featured Events
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
            Don't miss out on the most popular events handpicked by our editors.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {featuredEvents.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button className="btn-secondary" onClick={() => navigate('/explore')}>
            View All Events <HiOutlineArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section style={{
        maxWidth: '1200px', margin: '0 auto', padding: '0 24px 96px',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <span className="badge badge-accent" style={{ marginBottom: '12px', display: 'inline-flex' }}>
            🚀 Why Eventify
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            fontWeight: '800', marginBottom: '12px',
          }}>
            Everything You Need
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
            Powerful tools designed to make event management effortless.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
        }}>
          {FEATURES.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              style={{
                padding: '32px',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                transition: 'border-color 0.3s, box-shadow 0.3s',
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
              <div style={{
                width: '56px', height: '56px', borderRadius: '14px',
                background: feat.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', marginBottom: '20px',
              }}>
                {feat.icon}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: '700',
                marginBottom: '10px',
              }}>
                {feat.title}
              </h3>
              <p style={{
                color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: '1.6',
              }}>
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={{
        maxWidth: '1000px', margin: '0 auto', padding: '0 24px 96px',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: 'center',
            padding: '64px 40px',
            borderRadius: 'var(--radius-xl)',
            background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.1))',
            border: '1px solid var(--color-border)',
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: '-50px', right: '-50px',
            width: '200px', height: '200px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.2), transparent)',
            filter: 'blur(40px)', pointerEvents: 'none',
          }} />
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
            fontWeight: '800', marginBottom: '16px',
            position: 'relative',
          }}>
            Ready to Create Your First Event?
          </h2>
          <p style={{
            color: 'var(--color-text-secondary)', fontSize: '1.05rem',
            maxWidth: '500px', margin: '0 auto 32px',
            position: 'relative',
          }}>
            Join thousands of organizers who trust Eventify to bring their vision to life.
          </p>
          <button
            className="btn-primary"
            onClick={() => navigate(isAuthenticated ? '/create-event' : '/register')}
            style={{ padding: '16px 40px', fontSize: '1.05rem', position: 'relative' }}
          >
            Get Started Free <HiOutlineArrowRight size={18} />
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
