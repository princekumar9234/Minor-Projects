import React, { useEffect } from 'react';
import { Bell, X, AlertTriangle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const AlarmNotification = ({ alarm, onDismiss, onSnooze }) => {
  useEffect(() => {
    // Note: Audio would be triggered here in a real scenario
    // For now we focus on the high-impact visual alert
    console.log(`Playing ringtone: ${alarm.ringtone}`);
  }, [alarm.ringtone]);

  return (
    <div className="notification-overlay">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="notification-backdrop"
      />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ 
          scale: 1, 
          opacity: 1, 
          y: 0,
        }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        className="glass-card notification-modal"
        style={{ borderTop: '4px solid var(--accent)' }}
      >
        <div className="bell-icon-container">
          <motion.div 
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'var(--accent)' }}
          />
          <Bell size={40} style={{ color: 'var(--accent)', position: 'relative', zIndex: 1 }} />
        </div>

        <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: '0 0 0.5rem 0', color: 'var(--accent)' }}>
          {alarm.label || 'CHRONOS ALERT'}
        </h2>
        <div className="digit-font" style={{ fontSize: '4rem', fontWeight: 800, color: 'white', marginBottom: '1rem' }}>
          {alarm.time}
        </div>
        
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
          Ringtone: <strong>{alarm.ringtone}</strong>
        </p>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSnooze(alarm.id, alarm.snoozeTime)}
            className="snooze-btn"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
          >
            <Zap size={18} />
            Remind Me Later ({alarm.snoozeTime}m)
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDismiss}
            className="dismiss-btn"
            style={{ margin: 0, background: 'rgba(255,255,255,0.05)', boxShadow: 'none', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            Dismiss Completely
          </motion.button>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(244, 63, 94, 0.4)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          <AlertTriangle size={12} />
          Critical Timing Event
        </div>
      </motion.div>
    </div>
  );
};

export default AlarmNotification;
