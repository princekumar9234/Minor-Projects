import React, { useState, useEffect, useCallback } from 'react';
import './index.css';

const IMAGES = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop',
    title: 'Ethereal Mountains',
    description: 'Majestic peaks touching the golden sky'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop',
    title: 'Verdent Valley',
    description: 'Breathtaking greenery in the heart of nature'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop',
    title: 'Golden Forest',
    description: 'Sunlight filtering through ancient trees'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop',
    title: 'Alpine Lake',
    description: 'Crystal clear reflections in serene waters'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop',
    title: 'Coastal Sunset',
    description: 'Where the ocean meets the burning horizon'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=2070&auto=format&fit=crop',
    title: 'Morning Mist',
    description: 'Ethereal fog blanketing the valley floor'
  }
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
  }, []);

  useEffect(() => {
    let interval;
    if (autoPlay && !isFullscreen) {
      interval = setInterval(nextSlide, 5000);
    }
    return () => clearInterval(interval);
  }, [autoPlay, isFullscreen, nextSlide]);

  const getSlideStyles = (index) => {
    const diff = index - currentIndex;
    
    // Normalize difference for circularity
    let normalizedDiff = diff;
    if (diff > IMAGES.length / 2) normalizedDiff -= IMAGES.length;
    if (diff < -IMAGES.length / 2) normalizedDiff += IMAGES.length;
    
    const absNormalizedDiff = Math.abs(normalizedDiff);
    
    // Responsive scaling
    const baseOffset = windowWidth < 480 ? 80 : windowWidth < 768 ? 110 : 140;
    const baseZ = windowWidth < 480 ? 150 : 250;

    const xOffset = normalizedDiff * baseOffset; 
    const rotateY = normalizedDiff * -35; 
    const translateZ = -absNormalizedDiff * baseZ; 
    const opacity = Math.max(0, 1 - absNormalizedDiff * 0.4);
    const zIndex = 100 - absNormalizedDiff;

    return {
      transform: `translateX(${xOffset}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`,
      opacity: opacity,
      zIndex: zIndex,
      pointerEvents: absNormalizedDiff === 0 ? 'auto' : 'none'
    };
  };

  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  return (
    <div className="app-container">
      <header style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '10px' }}>
          Lumina Gallery
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Experience the depth of visual storytelling</p>
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="slider-container" 
             onMouseEnter={() => setAutoPlay(false)}
             onMouseLeave={() => setAutoPlay(true)}
             onTouchStart={onTouchStart}
             onTouchMove={onTouchMove}
             onTouchEnd={onTouchEnd}
        >
          <div className="carousel">
            {IMAGES.map((image, index) => (
              <div
                key={image.id}
                className={`slide ${index === currentIndex ? 'active' : ''}`}
                style={getSlideStyles(index)}
                onClick={() => index === currentIndex && setIsFullscreen(true)}
              >
                <img src={image.url} alt={image.title} />
                <div className="slide-overlay">
                  <h3>{image.title}</h3>
                  <p>{image.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="controls">
          <button className="control-btn" onClick={prevSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button className="control-btn" onClick={nextSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>

        <div className="thumbnails">
          {IMAGES.map((image, index) => (
            <div
              key={image.id}
              className={`thumb ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            >
              <img src={image.url} alt={image.title} />
            </div>
          ))}
        </div>
      </main>

      {isFullscreen && (
        <div className="modal-overlay" onClick={() => setIsFullscreen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="close-modal" onClick={() => setIsFullscreen(false)}>&times;</span>
            <img src={IMAGES[currentIndex].url} alt={IMAGES[currentIndex].title} />
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <h2>{IMAGES[currentIndex].title}</h2>
              <p style={{ color: 'var(--text-muted)' }}>{IMAGES[currentIndex].description}</p>
            </div>
          </div>
        </div>
      )}

      <footer style={{ marginTop: 'auto', padding: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        &copy; 2026 Lumina 3D Gallery &bull; Minimalist Vision
      </footer>
    </div>
  );
}

export default App;
