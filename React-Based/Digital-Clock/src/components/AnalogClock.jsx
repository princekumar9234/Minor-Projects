import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const AnalogClock = ({ time }) => {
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
  const milliseconds = time.getMilliseconds();

  // Calculate rotations:
  // 360 degrees / 60 units = 6 degrees per unit
  // Add fractional degrees based on sub-units for smooth motion
  const secRotation = (seconds * 6) + (milliseconds * 0.006);
  const minRotation = (minutes * 6) + (seconds * 0.1);
  const hourRotation = (hours % 12 * 30) + (minutes * 0.5);

  return (
    <div 
      className="perspective-1000 w-full flex justify-center py-10"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="analog-container"
      >
        <div className="clock-face" style={{ transform: "translateZ(40px)" }}>
          {/* Numbers */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
            <div 
              key={num} 
              className="number-marker" 
              style={{ transform: `rotate(${num * 30}deg)` }}
            >
              <div style={{ transform: `rotate(${-num * 30}deg)` }}>
                {num}
              </div>
            </div>
          ))}

          {/* Hands */}
          <div 
            className="hand hour-hand" 
            style={{ transform: `rotate(${hourRotation}deg) translateZ(5px)` }} 
          />
          <div 
            className="hand min-hand" 
            style={{ transform: `rotate(${minRotation}deg) translateZ(10px)` }} 
          />
          <div 
            className="hand sec-hand" 
            style={{ transform: `rotate(${secRotation}deg) translateZ(15px)` }} 
          />
          
          <div className="clock-center" style={{ transform: "translateZ(20px)" }} />
        </div>

        {/* Inner Label */}
        <div 
          className="absolute" 
          style={{ bottom: '25%', left: '50%', transform: 'translateX(-50%) translateZ(20px)', opacity: 0.3, letterSpacing: '0.2em', fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase' }}
        >
          Chronos Precision
        </div>
      </motion.div>
    </div>
  );
};

export default AnalogClock;
