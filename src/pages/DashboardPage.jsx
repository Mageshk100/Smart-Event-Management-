import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  HiOutlineUsers, HiOutlineCalendar, HiOutlineCash,
  HiOutlineTicket, HiOutlineTrendingUp, HiOutlinePlusCircle,
} from 'react-icons/hi';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import useStore from '../store/useStore';
import { ANALYTICS } from '../data/mockData';

const COLORS = ['#8b5cf6', '#06b6d4', '#f43f5e', '#eab308', '#22c55e', '#f97316', '#a855f7', '#3b82f6'];

const DashboardPage = () => {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, events } = useStore();

  if (!isAuthenticated || (currentUser?.role !== 'admin' && currentUser?.role !== 'organizer')) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔒</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Access Denied</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px' }}>Dashboard is for Admins and Organizers only.</p>
          <button className="btn-primary" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    );
  }

  const isAdmin = currentUser.role === 'admin';
  const myEvents = events.filter(e => e.organizerId === currentUser.id);
  const totalRevenue = isAdmin ? ANALYTICS.totalRevenue : myEvents.reduce((sum, e) => sum + (e.ticketsSold * e.price), 0);
  const totalTickets = isAdmin ? ANALYTICS.totalBookings : myEvents.reduce((sum, e) => sum + e.ticketsSold, 0);

  const statCards = [
    { icon: <HiOutlineCalendar size={24} />, label: isAdmin ? 'Total Events' : 'My Events', value: isAdmin ? ANALYTICS.totalEvents : myEvents.length, color: '#8b5cf6' },
    { icon: <HiOutlineUsers size={24} />, label: isAdmin ? 'Total Users' : 'Total Attendees', value: isAdmin ? ANALYTICS.totalUsers.toLocaleString() : totalTickets.toLocaleString(), color: '#06b6d4' },
    { icon: <HiOutlineCash size={24} />, label: 'Revenue', value: `$${totalRevenue.toLocaleString()}`, color: '#22c55e' },
    { icon: <HiOutlineTicket size={24} />, label: 'Tickets Sold', value: totalTickets.toLocaleString(), color: '#f43f5e' },
  ];

  return (
    <div className="page-container bg-grid">
      <div className="page-content">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', marginBottom: '4px' }}>
                Dashboard
              </h1>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Welcome back, <span style={{ color: 'var(--color-accent)' }}>{currentUser.name}</span>
              </p>
            </div>
            {(currentUser.role === 'organizer' || currentUser.role === 'admin') && (
              <button className="btn-primary" onClick={() => navigate('/create-event')}>
                <HiOutlinePlusCircle size={18} /> Create Event
              </button>
            )}
          </div>

          {/* Stat Cards */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px', marginBottom: '32px',
          }}>
            {statCards.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{
                  padding: '24px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg-card)',
                  display: 'flex', alignItems: 'center', gap: '16px',
                }}
              >
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px',
                  background: `${stat.color}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: stat.color,
                }}>
                  {stat.icon}
                </div>
                <div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', fontWeight: '500' }}>{stat.label}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: '800' }}>{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr',
            gap: '20px', marginBottom: '32px',
          }} className="dashboard-charts">
            {/* Revenue Chart */}
            <div style={{
              padding: '24px', borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)', background: 'var(--color-bg-card)',
            }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '20px' }}>
                <HiOutlineTrendingUp size={18} style={{ display: 'inline', marginRight: '8px', color: 'var(--color-accent)' }} />
                Revenue Overview
              </h3>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={ANALYTICS.monthlyRevenue}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
                  <XAxis dataKey="month" stroke="#6b6980" fontSize={12} />
                  <YAxis stroke="#6b6980" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{
                      background: '#1a1a2e', border: '1px solid rgba(139,92,246,0.3)',
                      borderRadius: '10px', color: '#eae8ff',
                    }}
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Category Pie */}
            <div style={{
              padding: '24px', borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)', background: 'var(--color-bg-card)',
            }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '20px' }}>
                Events by Category
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={ANALYTICS.eventsByCategory}
                    dataKey="count"
                    nameKey="category"
                    cx="50%" cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {ANALYTICS.eventsByCategory.map((entry, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: '#1a1a2e', border: '1px solid rgba(139,92,246,0.3)',
                      borderRadius: '10px', color: '#eae8ff', fontSize: '0.85rem',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginTop: '8px' }}>
                {ANALYTICS.eventsByCategory.slice(0, 5).map((cat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: COLORS[i] }} />
                    {cat.category}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Bookings Table */}
          <div style={{
            padding: '24px', borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)', background: 'var(--color-bg-card)',
          }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '20px' }}>
              Recent Bookings
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['User', 'Event', 'Amount', 'Date'].map(h => (
                      <th key={h} style={{
                        textAlign: 'left', padding: '12px 16px',
                        color: 'var(--color-text-muted)', fontSize: '0.8rem',
                        fontWeight: '600', textTransform: 'uppercase',
                        borderBottom: '1px solid var(--color-border)',
                      }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ANALYTICS.recentBookings.map((booking, i) => (
                    <tr key={i} style={{ transition: 'background 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(139,92,246,0.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '14px 16px', fontSize: '0.9rem', fontWeight: '500' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{
                            width: '32px', height: '32px', borderRadius: '8px',
                            background: `${COLORS[i % COLORS.length]}30`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: COLORS[i % COLORS.length], fontWeight: '700', fontSize: '13px',
                          }}>
                            {booking.user.charAt(0)}
                          </div>
                          {booking.user}
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{booking.event}</td>
                      <td style={{ padding: '14px 16px', fontSize: '0.9rem', fontWeight: '600', color: 'var(--color-success)' }}>${booking.amount}</td>
                      <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{booking.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .dashboard-charts { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;
