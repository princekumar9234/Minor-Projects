import React, { useState, useEffect } from 'react';
import DigitalClock from './components/DigitalClock';
import AnalogClock from './components/AnalogClock';
import WorldClock from './components/WorldClock';
import AlarmManager from './components/AlarmManager';
import AlarmNotification from './components/AlarmNotification';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [alarms, setAlarms] = useState([]);
  const [activeAlarm, setActiveAlarm] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mode, setMode] = useState('digital');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      if (now.getMilliseconds() < 100) {
        checkAlarms(now);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [alarms]);

  const checkAlarms = (now) => {
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    const currentDay = now.getDay();
    
    // Check if any alarm matches current time, current day, is enabled and not dismissed
    const triggered = alarms.find(alarm => 
      alarm.time === timeString && 
      alarm.enabled && 
      !alarm.dismissed &&
      alarm.repeatDays.includes(currentDay)
    );
    
    if (triggered) {
      setActiveAlarm(triggered);
      // Mark as dismissed for this minute so it doesn't re-trigger every tick
      setAlarms(prev => prev.map(a => a.id === triggered.id ? { ...a, dismissed: true } : a));
    }

    // Reset dismissal status when the minute passes
    setAlarms(prev => prev.map(a => {
      if (a.time !== timeString) {
        return { ...a, dismissed: false };
      }
      return a;
    }));
  };

  const addAlarm = (alarmData) => {
    setAlarms([...alarms, { 
      ...alarmData,
      id: Date.now(), 
      enabled: true, 
      dismissed: false 
    }]);
  };

  const deleteAlarm = (id) => {
    setAlarms(alarms.filter(a => a.id !== id));
  };

  const toggleAlarm = (id) => {
    setAlarms(alarms.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a));
  };

  const dismissActiveAlarm = () => {
    setActiveAlarm(null);
  };

  const snoozeAlarm = (id, minutes) => {
    const alarmToSnooze = alarms.find(a => a.id === id);
    if (!alarmToSnooze) return;

    // Calculate new time string
    const now = new Date();
    const snoozeDate = new Date(now.getTime() + minutes * 60000);
    const newHours = snoozeDate.getHours().toString().padStart(2, '0');
    const newMinutes = snoozeDate.getMinutes().toString().padStart(2, '0');
    const newTime = `${newHours}:${newMinutes}`;

    // Update the existing alarm's time or create a temporary one?
    // Let's modify the current alarm instance's time for simplicity
    setAlarms(prev => prev.map(a => a.id === id ? { ...a, time: newTime, dismissed: false } : a));
    setActiveAlarm(null);
  };

  return (
    <div className="app-container">
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />

      <main className="main-content">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="hero-title">Digital Clock</h1>
          <p className="hero-subtitle">Engineering Time & Space</p>
        </motion.div>

        <div className="mode-switcher">
          <button className={`mode-btn ${mode === 'digital' ? 'active' : ''}`} onClick={() => setMode('digital')}>Digital</button>
          <button className={`mode-btn ${mode === 'analog' ? 'active' : ''}`} onClick={() => setMode('analog')}>Analog</button>
          <button className={`mode-btn ${mode === 'world' ? 'active' : ''}`} onClick={() => setMode('world')}>World</button>
        </div>

        <div className="w-full relative min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {mode === 'digital' && (
              <motion.div key="digital" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.4 }} className="w-full">
                <DigitalClock time={currentTime} />
              </motion.div>
            )}
            {mode === 'analog' && (
              <motion.div key="analog" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 0.4 }} className="w-full flex justify-center">
                <AnalogClock time={currentTime} />
              </motion.div>
            )}
            {mode === 'world' && (
              <motion.div key="world" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="w-full">
                <WorldClock time={currentTime} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ paddingBottom: '4rem', width: '100%' }}>
          <AlarmManager alarms={alarms} onAdd={addAlarm} onDelete={deleteAlarm} onToggle={toggleAlarm} />
        </div>
      </main>

      <AnimatePresence>
        {activeAlarm && (
          <AlarmNotification 
            alarm={activeAlarm} 
            onDismiss={dismissActiveAlarm} 
            onSnooze={snoozeAlarm}
          />
        )}
      </AnimatePresence>

      <footer style={{ paddingBottom: '2rem', opacity: 0.3, fontSize: '0.75rem' }}>
        &copy; 2026 Chronos Digital. Precision Engineering.
      </footer>
    </div>
  );
}

export default App;
