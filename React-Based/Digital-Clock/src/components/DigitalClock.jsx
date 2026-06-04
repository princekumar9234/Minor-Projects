import React, { useState, useRef } from 'react';
import AnimatedDigit from './AnimatedDigit';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const DigitalClock = ({ time }) => {
  const cardRef = useRef(null);

  // 3D Tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  
  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');

  const ampm = hours >= 12 ? 'PM' : 'AM';

  return (
    <div 
      className="perspective-1000 w-full"
      style={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={cardRef}
        className="glass-card"
        style={{ 
          width: '100%', 
          maxWidth: '800px', 
          minHeight: '300px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
      >
        <div className="label-top" style={{ transform: "translateZ(30px)" }}>
          Universal Atomic Sync
        </div>

        <div 
          className="clock-display digit-font"
          style={{ transform: "translateZ(80px)" }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <AnimatedDigit value={formattedHours[0]} />
            <AnimatedDigit value={formattedHours[1]} />
          </div>
          
          <motion.span 
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="clock-colon"
            style={{ padding: '0 0.1em' }}
          >
            :
          </motion.span>
          
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <AnimatedDigit value={formattedMinutes[0]} />
            <AnimatedDigit value={formattedMinutes[1]} />
          </div>

          <span style={{ opacity: 0.15, fontSize: '0.6em', color: 'var(--primary)', margin: '0 0.2em' }}>:</span>

          <div className="clock-seconds" style={{ display: 'flex', alignItems: 'center' }}>
            <AnimatedDigit value={formattedSeconds[0]} />
            <AnimatedDigit value={formattedSeconds[1]} />
          </div>
        </div>

        <div 
          className="ampm-badge"
          style={{ transform: "translateZ(50px)" }}
        >
          {ampm}
        </div>

        {/* Date Display */}
        <div 
          className="date-container"
          style={{ transform: "translateZ(40px)" }}
        >
          {time.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>

        {/* Decorative inner glow */}
        <div 
          className="inner-glow"
          style={{
            position: 'absolute',
            inset: '20px',
            border: '1px solid rgba(99,102,241,0.05)',
            borderRadius: '16px',
            pointerEvents: 'none',
            transform: 'translateZ(10px)'
          }}
        />
      </motion.div>
    </div>
  );
};

export default DigitalClock;
