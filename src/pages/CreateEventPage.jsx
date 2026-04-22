import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi';
import useStore from '../store/useStore';
import { CATEGORIES } from '../data/mockData';
import toast from 'react-hot-toast';

const CreateEventPage = () => {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, createEvent } = useStore();

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Technology',
    date: '',
    time: '09:00',
    endDate: '',
    endTime: '17:00',
    venue: '',
    isOnline: false,
    capacity: 100,
    price: 0,
    currency: 'USD',
    status: 'draft',
    featured: false,
    tags: '',
    ticketTypes: [{ name: 'Standard', price: 0, available: 100, total: 100 }],
  });

  if (!isAuthenticated || (currentUser?.role !== 'organizer' && currentUser?.role !== 'admin')) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔒</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Access Restricted</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px' }}>You need to be an Organizer or Admin to create events.</p>
          <button className="btn-primary" onClick={() => navigate('/login')}>Login as Organizer</button>
        </div>
      </div>
    );
  }

  const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleTicketChange = (index, field, value) => {
    const updated = [...form.ticketTypes];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'total') updated[index].available = Number(value);
    setForm(prev => ({ ...prev, ticketTypes: updated }));
  };

  const addTicketType = () => {
    setForm(prev => ({
      ...prev,
      ticketTypes: [...prev.ticketTypes, { name: '', price: 0, available: 50, total: 50 }],
    }));
  };

  const removeTicketType = (index) => {
    if (form.ticketTypes.length <= 1) return;
    setForm(prev => ({
      ...prev,
      ticketTypes: prev.ticketTypes.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (status) => {
    if (!form.title || !form.date || !form.venue) {
      toast.error('Please fill in all required fields');
      return;
    }
    const eventData = {
      ...form,
      status,
      price: Math.min(...form.ticketTypes.map(t => t.price)),
      capacity: form.ticketTypes.reduce((sum, t) => sum + Number(t.total), 0),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      banner: null,
    };
    const created = createEvent(eventData);
    if (created) navigate(`/event/${created.id}`);
  };

  return (
    <div className="page-container bg-grid">
      <div className="page-content" style={{ maxWidth: '800px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>
            Create <span className="gradient-text">New Event</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', marginBottom: '40px' }}>
            Fill in the details to create your amazing event
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong"
          style={{ borderRadius: 'var(--radius-xl)', padding: '32px' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Title */}
            <FormField label="Event Title *">
              <input className="input-field" value={form.title} onChange={(e) => handleChange('title', e.target.value)} placeholder="Give your event a catchy name" />
            </FormField>

            {/* Description */}
            <FormField label="Description">
              <textarea className="input-field" value={form.description} onChange={(e) => handleChange('description', e.target.value)} placeholder="Describe what attendees can expect..." rows={4} style={{ resize: 'vertical' }} />
            </FormField>

            {/* Category + Online Toggle */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <FormField label="Category">
                <select className="input-field" value={form.category} onChange={(e) => handleChange('category', e.target.value)}>
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </FormField>
              <FormField label="Event Type">
                <div style={{ display: 'flex', gap: '10px', marginTop: '2px' }}>
                  <button type="button" onClick={() => handleChange('isOnline', false)}
                    style={{
                      flex: 1, padding: '12px', borderRadius: 'var(--radius-md)',
                      border: `2px solid ${!form.isOnline ? 'var(--color-accent)' : 'var(--color-border)'}`,
                      background: !form.isOnline ? 'rgba(139,92,246,0.1)' : 'transparent',
                      color: 'var(--color-text-primary)', cursor: 'pointer', fontFamily: 'var(--font-body)',
                      fontWeight: '600', fontSize: '0.9rem',
                    }}>
                    <HiOutlineLocationMarker size={16} style={{ marginRight: '6px', display: 'inline' }} /> In-Person
                  </button>
                  <button type="button" onClick={() => handleChange('isOnline', true)}
                    style={{
                      flex: 1, padding: '12px', borderRadius: 'var(--radius-md)',
                      border: `2px solid ${form.isOnline ? 'var(--color-accent)' : 'var(--color-border)'}`,
                      background: form.isOnline ? 'rgba(139,92,246,0.1)' : 'transparent',
                      color: 'var(--color-text-primary)', cursor: 'pointer', fontFamily: 'var(--font-body)',
                      fontWeight: '600', fontSize: '0.9rem',
                    }}>
                    🌐 Online
                  </button>
                </div>
              </FormField>
            </div>

            {/* Date & Time */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' }}>
              <FormField label="Start Date *">
                <input type="date" className="input-field" value={form.date} onChange={(e) => handleChange('date', e.target.value)} />
              </FormField>
              <FormField label="Start Time">
                <input type="time" className="input-field" value={form.time} onChange={(e) => handleChange('time', e.target.value)} />
              </FormField>
              <FormField label="End Date">
                <input type="date" className="input-field" value={form.endDate} onChange={(e) => handleChange('endDate', e.target.value)} />
              </FormField>
              <FormField label="End Time">
                <input type="time" className="input-field" value={form.endTime} onChange={(e) => handleChange('endTime', e.target.value)} />
              </FormField>
            </div>

            {/* Venue */}
            <FormField label="Venue *">
              <input className="input-field" value={form.venue} onChange={(e) => handleChange('venue', e.target.value)} placeholder={form.isOnline ? 'e.g., Zoom, Google Meet link' : 'e.g., Convention Center, San Francisco'} />
            </FormField>

            {/* Tags */}
            <FormField label="Tags (comma separated)">
              <input className="input-field" value={form.tags} onChange={(e) => handleChange('tags', e.target.value)} placeholder="e.g., AI, Technology, Workshop" />
            </FormField>

            {/* Ticket Types */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <label style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Ticket Types</label>
                <button type="button" onClick={addTicketType} style={{
                  padding: '6px 14px', borderRadius: '8px',
                  background: 'rgba(139,92,246,0.1)', border: '1px solid var(--color-border)',
                  color: 'var(--color-accent)', fontSize: '0.8rem', fontWeight: '600',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px',
                  fontFamily: 'var(--font-body)',
                }}>
                  <HiOutlinePlus size={14} /> Add Type
                </button>
              </div>

              {form.ticketTypes.map((ticket, i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto',
                  gap: '10px', marginBottom: '10px', alignItems: 'end',
                }}>
                  <FormField label={i === 0 ? 'Name' : ''}>
                    <input className="input-field" value={ticket.name} onChange={(e) => handleTicketChange(i, 'name', e.target.value)} placeholder="e.g., VIP" />
                  </FormField>
                  <FormField label={i === 0 ? 'Price ($)' : ''}>
                    <input type="number" className="input-field" value={ticket.price} onChange={(e) => handleTicketChange(i, 'price', Number(e.target.value))} min={0} />
                  </FormField>
                  <FormField label={i === 0 ? 'Quantity' : ''}>
                    <input type="number" className="input-field" value={ticket.total} onChange={(e) => handleTicketChange(i, 'total', Number(e.target.value))} min={1} />
                  </FormField>
                  <button
                    type="button"
                    onClick={() => removeTicketType(i)}
                    disabled={form.ticketTypes.length <= 1}
                    style={{
                      width: '40px', height: '40px', borderRadius: 'var(--radius-md)',
                      background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                      color: 'var(--color-error)', cursor: form.ticketTypes.length <= 1 ? 'not-allowed' : 'pointer',
                      opacity: form.ticketTypes.length <= 1 ? 0.3 : 1,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '18px', fontWeight: '700',
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div style={{
              display: 'flex', gap: '12px', justifyContent: 'flex-end',
              paddingTop: '16px', borderTop: '1px solid var(--color-border)',
            }}>
              <button className="btn-secondary" onClick={() => handleSubmit('draft')}>
                Save as Draft
              </button>
              <button className="btn-primary" onClick={() => handleSubmit('published')}>
                <HiOutlinePlus size={16} /> Publish Event
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const FormField = ({ label, children }) => (
  <div>
    {label && (
      <label style={{
        display: 'block', marginBottom: '6px',
        color: 'var(--color-text-secondary)', fontSize: '0.85rem', fontWeight: '500',
      }}>
        {label}
      </label>
    )}
    {children}
  </div>
);

export default CreateEventPage;
