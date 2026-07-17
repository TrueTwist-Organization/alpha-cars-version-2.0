import React, { useEffect, useRef, useState } from 'react';

export default function PointillismPortrait() {
  const sectionRef = useRef(null);
  const isVisibleRef = useRef(false);
  const canvasRef = useRef(null);
  const [activeStyle, setActiveStyle] = useState('pointillism');
  const [isRendering, setIsRendering] = useState(false);
  const imageRef = useRef(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const styles = [
    { id: 'regular', name: 'Regular Image', desc: 'Original digital photograph' },
    { id: 'pointillism', name: 'Pointillism', desc: 'Random fine color dots (70,000)' },
    { id: 'dotmatrix', name: 'Dot Matrix Art', desc: 'Uniform digital pixel matrix' }
  ];

  const renderCanvas = (styleId) => {
    const canvas = canvasRef.current;
    if (!canvas || !imageRef.current) return;
    const ctx = canvas.getContext('2d');
    const img = imageRef.current;

    const maxDim = 1200;
    let targetWidth = img.width;
    let targetHeight = img.height;
    if (targetWidth > maxDim || targetHeight > maxDim) {
      const ratio = Math.min(maxDim / targetWidth, maxDim / targetHeight);
      targetWidth = Math.floor(targetWidth * ratio);
      targetHeight = Math.floor(targetHeight * ratio);
    }

    canvas.width = targetWidth;
    canvas.height = targetHeight;

    // Create temp canvas to read pixels
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = targetWidth;
    tempCanvas.height = targetHeight;
    tempCtx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const imageData = tempCtx.getImageData(0, 0, targetWidth, targetHeight);
    const data = imageData.data;
    const imgWidth = targetWidth;
    const imgHeight = targetHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (styleId === 'regular') {
      ctx.drawImage(img, 0, 0);
    } 
    else if (styleId === 'pointillism') {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const dots = 120000; // Increased dot count for more detail since we skip background
      for (let i = 0; i < dots; i++) {
        const x = Math.floor(Math.random() * imgWidth);
        const y = Math.floor(Math.random() * imgHeight);

        const index = (y * imgWidth + x) * 4;
        const r = data[index];
        const g = data[index + 1];
        const b = data[index + 2];

        // Skip drawing dark background pixels to keep white background clean and shape sharp
        if (r < 28 && g < 28 && b < 28) {
          continue;
        }

        const radius = Math.random() * 2.5 + 0.5;

        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
    } 
    else if (styleId === 'dotmatrix') {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const spacing = 8;
      const dotSize = 6;
      for (let y = 0; y < imgHeight; y += spacing) {
        for (let x = 0; x < imgWidth; x += spacing) {
          const index = (y * imgWidth + x) * 4;
          const r = data[index];
          const g = data[index + 1];
          const b = data[index + 2];

          // Skip drawing dark background pixels
          if (r < 28 && g < 28 && b < 28) {
            continue;
          }

          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          ctx.fillRect(x, y, dotSize, dotSize);
        }
      }
    }
  };

  useEffect(() => {
    setIsRendering(true);
    const img = new Image();
    img.src = '/portrait.jpg';
    img.onload = () => {
      imageRef.current = img;
      renderCanvas(activeStyle);
      setIsRendering(false);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting; },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!imageRef.current) return;
      if (zoom > 1) return; // Pause auto-change if user is zoomed in exploring details
      if (!isVisibleRef.current) return; // Pause auto-change when section is not in viewport

      setActiveStyle((currentStyle) => {
        const currentIndex = styles.findIndex((s) => s.id === currentStyle);
        const nextIndex = (currentIndex + 1) % styles.length;
        const nextStyleId = styles[nextIndex].id;

        setIsRendering(true);
        requestAnimationFrame(() => {
          setTimeout(() => {
            renderCanvas(nextStyleId);
            setIsRendering(false);
          }, 30);
        });

        return nextStyleId;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeStyle, zoom]);

  const handleStyleChange = (styleId) => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setActiveStyle(styleId);
    setIsRendering(true);
    // Allow React UI to render loading state before running the canvas rendering blocking code
    requestAnimationFrame(() => {
      setTimeout(() => {
        renderCanvas(styleId);
        setIsRendering(false);
      }, 30);
    });
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `alpha-art-${styles.find(s => s.id === activeStyle)?.name.toLowerCase().replace(/\s+/g, '-') || 'generator'}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <section ref={sectionRef} className="pointillism-section">
      <div className="studio-title">
        Art Generator Studio
      </div>

      <div className="studio-layout">
        {/* Sidebar Options */}
        <div className="studio-sidebar">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => handleStyleChange(style.id)}
              className={`studio-sidebar-btn ${activeStyle === style.id ? 'active' : ''}`}
            >
              <div style={{ fontWeight: 'bold', fontSize: '16px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {style.name}
              </div>
              <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>
                {style.desc}
              </div>
            </button>
          ))}
        </div>

        {/* Canvas Preview */}
        <div className="studio-preview">
          {/* Method Title Label */}
          <div style={{
            fontSize: '14px',
            color: '#555',
            fontWeight: '600',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(0, 0, 0, 0.03)',
            padding: '8px 20px',
            borderRadius: '30px',
            border: '1px solid rgba(0,0,0,0.06)'
          }}>
            Method: <span style={{ color: 'var(--accent-color, #c8102e)', fontWeight: '800' }}>{styles.find(s => s.id === activeStyle)?.name}</span>
          </div>

          <div className="studio-canvas-container">
            {isRendering && (
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'rgba(255,255,255,0.8)',
                  backdropFilter: 'blur(4px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10
                }}
              >
                <div style={{ color: 'var(--accent-color, #c8102e)', fontWeight: 'bold', fontSize: '18px', letterSpacing: '2px' }}>
                  RENDERING...
                </div>
              </div>
            )}
            <canvas 
              ref={canvasRef} 
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                boxShadow: zoom === 1 ? '0 10px 30px rgba(0,0,0,0.05)' : 'none',
                borderRadius: '8px',
                display: 'block',
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
                cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
                transition: isDragging ? 'none' : 'transform 0.15s ease'
              }}
            />

            {/* Floating Zoom Control Bar */}
            <div 
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(0,0,0,0.1)',
                padding: '6px 14px',
                borderRadius: '30px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                zIndex: 8,
                boxShadow: '0 10px 25px rgba(0,0,0,0.08)'
              }}
            >
              <button 
                onClick={() => {
                  const newZoom = Math.max(0.25, zoom - 0.25);
                  setZoom(newZoom);
                  if (newZoom <= 1) {
                    setPan({ x: 0, y: 0 });
                  }
                }}
                style={{
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#333',
                  width: '28px',
                  height: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  transition: 'background 0.2s',
                  padding: 0
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                −
              </button>
              <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#555', minWidth: '45px', textAlign: 'center', fontFamily: 'var(--number-font, sans-serif)' }}>
                {Math.round(zoom * 100)}%
              </span>
              <button 
                onClick={() => setZoom(prev => Math.min(4, prev + 0.25))}
                style={{
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#333',
                  width: '28px',
                  height: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  transition: 'background 0.2s',
                  padding: 0
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                +
              </button>
              <button 
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                style={{
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: '11px',
                  color: 'var(--accent-color, #c8102e)',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  transition: 'background 0.2s',
                  textTransform: 'uppercase',
                  fontWeight: '800',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(200, 16, 46, 0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                Reset
              </button>
              
              <div style={{ width: '1px', height: '14px', background: 'rgba(0,0,0,0.1)', margin: '0 4px' }} />
              
              <button 
                onClick={handleDownload}
                style={{
                  border: 'none',
                  background: 'rgba(200, 16, 46, 0.05)',
                  cursor: 'pointer',
                  fontSize: '11px',
                  color: 'var(--accent-color, #c8102e)',
                  padding: '6px 12px',
                  borderRadius: '15px',
                  transition: 'background 0.2s',
                  textTransform: 'uppercase',
                  fontWeight: '800',
                  letterSpacing: '0.5px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(200, 16, 46, 0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(200, 16, 46, 0.05)'}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
