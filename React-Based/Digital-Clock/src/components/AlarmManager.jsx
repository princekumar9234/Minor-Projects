import React, { useState } from 'react';
import { Plus, Trash2, Bell, BellOff, Clock, Tag, Music, Calendar, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const AlarmManager = ({ alarms, onAdd, onDelete, onToggle }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newAlarm, setNewAlarm] = useState({
    time: '08:00',
    label: '',
    ringtone: 'Default',
    soundType: 'Soft Pulse',
    snoozeTime: 5,
    repeatDays: [1, 2, 3, 4, 5] // Default Mon-Fri
  });

  const handleDayToggle = (dayIndex) => {
    setNewAlarm(prev => ({
      ...prev,
      repeatDays: prev.repeatDays.includes(dayIndex)
        ? prev.repeatDays.filter(d => d !== dayIndex)
        : [...prev.repeatDays, dayIndex]
    }));
  };

  const handleAdd = () => {
    onAdd(newAlarm);
    setIsAdding(false);
    // Reset form
    setNewAlarm({
      time: '08:00',
      label: '',
      ringtone: 'Default',
      soundType: 'Soft Pulse',
      snoozeTime: 5,
      repeatDays: [1, 2, 3, 4, 5]
    });
  };

  return (
    <div className="alarm-section">
      <div className="section-header">
        <h2 className="section-title">
          <Clock size={20} style={{ color: 'var(--primary)' }} />
          Active Alarms
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAdding(!isAdding)}
          className="add-btn"
        >
          <Plus size={24} style={{ transform: isAdding ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s' }} />
        </motion.button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', marginBottom: '2rem' }}
          >
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: '1', minWidth: '150px' }}>
                  <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Set Time</label>
                  <input 
                    type="time" 
                    value={newAlarm.time}
                    onChange={(e) => setNewAlarm({ ...newAlarm, time: e.target.value })}
                    className="digit-font settings-input"
                    style={{ fontSize: '1.5rem' }}
                  />
                </div>
                <div style={{ flex: '2', minWidth: '200px' }}>
                  <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Label</label>
                  <div style={{ position: 'relative' }}>
                    <Tag size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                    <input 
                      type="text" 
                      placeholder="Wake up, Gym, etc."
                      value={newAlarm.label}
                      onChange={(e) => setNewAlarm({ ...newAlarm, label: e.target.value })}
                      className="settings-input"
                      style={{ paddingLeft: '2.5rem' }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Ringtone</label>
                  <select 
                    className="settings-input"
                    value={newAlarm.ringtone}
                    onChange={(e) => setNewAlarm({ ...newAlarm, ringtone: e.target.value })}
                  >
                    <option>Default</option>
                    <option>Radar</option>
                    <option>Classic Bell</option>
                    <option>Digital Dawn</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Snooze</label>
                  <select 
                    className="settings-input"
                    value={newAlarm.snoozeTime}
                    onChange={(e) => setNewAlarm({ ...newAlarm, snoozeTime: parseInt(e.target.value) })}
                  >
                    <option value={5}>5 Minutes</option>
                    <option value={10}>10 Minutes</option>
                    <option value={15}>15 Minutes</option>
                    <option value={30}>30 Minutes</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Repeat Days</label>
                <div className="day-picker">
                  {weekdays.map((day, i) => (
                    <button
                      key={i}
                      onClick={() => handleDayToggle(i)}
                      className={`day-btn ${newAlarm.repeatDays.includes(i) ? 'active' : ''}`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleAdd}
                className="w-full"
                style={{
                  padding: '1rem',
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  marginTop: '0.5rem',
                  boxShadow: '0 10px 20px var(--primary-glow)'
                }}
              >
                Create Advanced Alarm
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="alarm-grid">
        <AnimatePresence mode="popLayout">
          {alarms.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '24px', gridColumn: '1 / -1' }}
            >
              No active alarms.
            </motion.div>
          ) : (
            alarms.map((alarm) => (
              <motion.div
                key={alarm.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`glass-card alarm-card ${alarm.enabled ? 'enabled' : 'disabled'}`}
                style={{ flexDirection: 'column', alignItems: 'stretch', gap: '1rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div className="alarm-time digit-font">{alarm.time}</div>
                    <div style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                      {alarm.label || 'No Label'}
                    </div>
                  </div>
                  <div className="alarm-actions">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onToggle(alarm.id)}
                      className={`action-btn btn-toggle ${alarm.enabled ? 'active' : ''}`}
                    >
                      {alarm.enabled ? <Bell size={18} /> : <BellOff size={18} />}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onDelete(alarm.id)}
                      className="action-btn btn-delete"
                    >
                      <Trash2 size={18} />
                    </motion.button>
                  </div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {weekdays.map((day, i) => (
                      <span key={i} style={{ 
                        fontSize: '0.6rem', 
                        color: alarm.repeatDays.includes(i) ? 'var(--primary)' : 'rgba(255,255,255,0.2)',
                        fontWeight: alarm.repeatDays.includes(i) ? '900' : '400'
                      }}>{day}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    <Music size={12} /> {alarm.ringtone}
                    <Zap size={12} /> {alarm.snoozeTime}m
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AlarmManager;
