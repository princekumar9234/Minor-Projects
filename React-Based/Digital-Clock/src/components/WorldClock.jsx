import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Plus, X } from 'lucide-react';

const availableZones = [
  { id: 'IST', name: 'India (IST)', zone: 'Asia/Kolkata' },
  { id: 'NYC', name: 'New York (EST)', zone: 'America/New_York' },
  { id: 'LON', name: 'London (GMT)', zone: 'Europe/London' },
  { id: 'TYO', name: 'Tokyo (JST)', zone: 'Asia/Tokyo' },
  { id: 'UTC', name: 'UTC', zone: 'UTC' },
  { id: 'DXB', name: 'Dubai (GST)', zone: 'Asia/Dubai' },
  { id: 'SYD', name: 'Sydney (AEDT)', zone: 'Australia/Sydney' },
];

const WorldClock = ({ time }) => {
  const [selectedZones, setSelectedZones] = useState(['IST', 'NYC', 'UTC']);

  const addZone = (e) => {
    const zoneId = e.target.value;
    if (zoneId && !selectedZones.includes(zoneId)) {
      setSelectedZones([...selectedZones, zoneId]);
    }
  };

  const removeZone = (id) => {
    setSelectedZones(selectedZones.filter(z => z !== id));
  };

  return (
    <div className="w-full flex flex-col gap-8 py-6">
      <div className="flex items-center justify-between px-2">
        <h2 className="section-title">
          <Globe size={20} style={{ color: 'var(--primary)' }} />
          World Standard
        </h2>
        
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Add Zone:</label>
          <select 
            className="timezone-select"
            onChange={addZone}
            defaultValue=""
          >
            <option value="" disabled>Select City</option>
            {availableZones
              .filter(z => !selectedZones.includes(z.id))
              .map(z => (
                <option key={z.id} value={z.id}>{z.name}</option>
              ))
            }
          </select>
        </div>
      </div>

      <div className="world-clock-grid">
        <AnimatePresence mode="popLayout">
          {selectedZones.map((zoneId) => {
            const zoneInfo = availableZones.find(z => z.id === zoneId);
            // Format time based on specific timezone
            const timeStr = time.toLocaleTimeString('en-US', {
              timeZone: zoneInfo.zone,
              hour12: true,
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            });

            return (
              <motion.div
                key={zoneId}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card world-card group relative"
              >
                <button 
                  onClick={() => removeZone(zoneId)}
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-accent"
                >
                  <X size={14} />
                </button>
                <span className="world-city">{zoneInfo.name}</span>
                <span className="world-time digit-font">{timeStr}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WorldClock;
