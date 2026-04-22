import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineSearch, HiOutlineAdjustments, HiOutlineX } from 'react-icons/hi';
import useStore from '../store/useStore';
import EventCard from '../components/EventCard';
import { CATEGORIES } from '../data/mockData';

const ExplorePage = () => {
  const {
    getFilteredEvents, searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    priceFilter, setPriceFilter,
  } = useStore();

  const [showFilters, setShowFilters] = useState(false);
  const filteredEvents = getFilteredEvents();

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setPriceFilter('all');
  };

  const hasActiveFilters = searchQuery || selectedCategory || priceFilter !== 'all';

  return (
    <div className="page-container bg-grid">
      <div className="page-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '40px' }}
        >
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            fontWeight: '800', marginBottom: '8px',
          }}>
            Explore <span className="gradient-text">Events</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem' }}>
            Find your next unforgettable experience
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong"
          style={{
            borderRadius: 'var(--radius-lg)', padding: '20px',
            marginBottom: '32px',
          }}
        >
          <div style={{
            display: 'flex', gap: '12px', alignItems: 'center',
            flexWrap: 'wrap',
          }}>
            {/* Search Input */}
            <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
              <HiOutlineSearch size={18} style={{
                position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                color: 'var(--color-text-muted)',
              }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events, topics, keywords..."
                className="input-field"
                style={{ paddingLeft: '42px' }}
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary"
              style={{ padding: '12px 20px', gap: '8px' }}
            >
              <HiOutlineAdjustments size={18} />
              Filters
              {hasActiveFilters && (
                <span style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: 'var(--color-accent)',
                }} />
              )}
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                style={{
                  padding: '12px 16px', borderRadius: 'var(--radius-md)',
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                  color: 'var(--color-error)', cursor: 'pointer', fontSize: '0.85rem',
                  fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px',
                  fontFamily: 'var(--font-body)', transition: 'all 0.2s',
                }}
              >
                <HiOutlineX size={14} /> Clear
              </button>
            )}
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                marginTop: '20px', paddingTop: '20px',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              {/* Categories */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block', marginBottom: '10px',
                  color: 'var(--color-text-secondary)', fontSize: '0.85rem', fontWeight: '600',
                }}>
                  Category
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <FilterChip
                    label="All"
                    active={!selectedCategory}
                    onClick={() => setSelectedCategory('')}
                  />
                  {CATEGORIES.map(cat => (
                    <FilterChip
                      key={cat}
                      label={cat}
                      active={selectedCategory === cat}
                      onClick={() => setSelectedCategory(cat)}
                    />
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <label style={{
                  display: 'block', marginBottom: '10px',
                  color: 'var(--color-text-secondary)', fontSize: '0.85rem', fontWeight: '600',
                }}>
                  Price
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { value: 'all', label: 'All Prices' },
                    { value: 'free', label: 'Free' },
                    { value: 'paid', label: 'Paid' },
                  ].map(opt => (
                    <FilterChip
                      key={opt.value}
                      label={opt.label}
                      active={priceFilter === opt.value}
                      onClick={() => setPriceFilter(opt.value)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Results Count */}
        <div style={{
          marginBottom: '24px', display: 'flex', justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Showing <span style={{ color: 'var(--color-accent)', fontWeight: '600' }}>{filteredEvents.length}</span> events
          </p>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {filteredEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center', padding: '80px 20px',
              color: 'var(--color-text-muted)',
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>
              No events found
            </h3>
            <p style={{ fontSize: '0.95rem' }}>Try adjusting your search or filters</p>
            <button className="btn-secondary" onClick={clearFilters} style={{ marginTop: '20px' }}>
              Clear All Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const FilterChip = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: '6px 16px', borderRadius: '9999px',
      background: active ? 'rgba(139,92,246,0.2)' : 'transparent',
      border: `1.5px solid ${active ? 'var(--color-accent)' : 'var(--color-border)'}`,
      color: active ? 'var(--color-accent)' : 'var(--color-text-secondary)',
      fontSize: '0.83rem', fontWeight: '500', cursor: 'pointer',
      transition: 'all 0.2s', fontFamily: 'var(--font-body)',
      whiteSpace: 'nowrap',
    }}
    onMouseEnter={(e) => {
      if (!active) {
        e.currentTarget.style.borderColor = 'var(--color-accent)';
        e.currentTarget.style.color = 'var(--color-accent)';
      }
    }}
    onMouseLeave={(e) => {
      if (!active) {
        e.currentTarget.style.borderColor = 'var(--color-border)';
        e.currentTarget.style.color = 'var(--color-text-secondary)';
      }
    }}
  >
    {label}
  </button>
);

export default ExplorePage;
