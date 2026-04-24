"use client";

import React, { useState, useEffect, useRef } from 'react';
import './styles/globals.css';

const BOOT_LINES = [
  { t: 'APEX_OS v4.2.1 INITIALIZING...', s: '' },
  { t: 'LOADING CREATIVE FRAMEWORKS...', s: '' },
  { t: 'AUTHENTICATING USER...', s: '' },
  { t: 'ROLE: CREATIVE_DIRECTOR', s: 'accent' },
  { t: 'CANDIDATE: RAMA_VENKATA_NANDAGIRI', s: 'accent' },
  { t: 'MODULE_01.ALS READY', s: '' },
  { t: '▶  APEX_CORE_INITIALIZED', s: 'accent' },
];

const ACCENT = { engine: '#FF4D00', aero: '#00C8F0', cockpit: '#B89A3C' };

export default function Page() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  const [phase, setPhase] = useState('boot'); // boot, intro, lesson, complete
  const [bootStep, setBootStep] = useState(0);
  const [bootOut, setBootOut] = useState(false);
  
  const [completedHotspots, setCompletedHotspots] = useState(new Set());
  const [activeHotspot, setActiveHotspot] = useState(null);

  const [carMousePos, setCarMousePos] = useState({ x: 0, y: 0 });
  const [isCarHovering, setIsCarHovering] = useState(false);
  const carRef = useRef(null);

  const handleCarMouseMove = (e) => {
    if (!carRef.current) return;
    const rect = carRef.current.getBoundingClientRect();
    setCarMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Boot sequence
  useEffect(() => {
    if (phase === 'boot') {
      if (bootStep < BOOT_LINES.length) {
        const timer = setTimeout(() => {
          setBootStep(prev => prev + 1);
        }, bootStep === BOOT_LINES.length - 1 ? 100 : 320);
        return () => clearTimeout(timer);
      } else {
        const timerOut = setTimeout(() => {
          setBootOut(true);
          setTimeout(() => {
            setPhase('intro');
          }, 1000);
        }, 700);
        return () => clearTimeout(timerOut);
      }
    }
  }, [phase, bootStep]);

  // Hover handlers
  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  // Hotspot logic
  const pickHotspot = (id) => {
    setActiveHotspot(id);
    setCompletedHotspots(prev => {
      const next = new Set(prev);
      next.add(id);
      if (next.size === 3) {
        setTimeout(() => setPhase('complete'), 1400);
      }
      return next;
    });
  };

  const pct = (completedHotspots.size / 3) * 100;

  return (
    <>
      <video src="./assets/hero intro.mp4" autoPlay loop muted playsInline className="global-bg" />
      <div 
        id="cursor" 
        className={isHovering ? 'hovering' : ''} 
        style={{ left: mousePos.x, top: mousePos.y }}
      ></div>
      <div 
        id="cursor-ring" 
        className={isHovering ? 'hovering' : ''} 
        style={{ left: mousePos.x, top: mousePos.y }}
      ></div>
      <div 
        id="glow" 
        style={{ left: mousePos.x, top: mousePos.y }}
      ></div>

      {phase === 'boot' && (
        <div id="boot" className={bootOut ? 'out' : ''}>
          <div className="terminal">
            <div className="t-logo">▲ APEX LEARNING SYSTEMS</div>
            <div id="tlines">
              {BOOT_LINES.slice(0, bootStep + 1).map((line, i) => (
                <div 
                  key={i} 
                  className={`t-line show ${i === bootStep ? 'active' : ''} ${line.s}`}
                >
                  {line.t}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase !== 'boot' && (
        <div id="app" className="on">
          <header className="header">
            <div className="h-logo">
              <div className="h-logo-sq"></div>
              APEX // MODULE 01 // HIGH-PERFORMANCE DYNAMICS
            </div>
            <div className="h-right">
              <span className="h-label">PROGRESS</span>
              <div className="pbar">
                <div className="pfill" style={{ width: `${pct}%` }}></div>
              </div>
              <span className="pcount">{completedHotspots.size}/3</span>
            </div>
          </header>

          {/* INTRO PHASE */}
          <div className={`phase ${phase === 'intro' ? 'on' : ''}`} id="pi">
            <div className="grid"></div>
            <div className="vi">
              <div className="tag">APEX LEARNING // AUTOMOTIVE SALES TRACK // MODULE 01 OF 08</div>
              <h1 className="vtitle">High-Performance<br/>Vehicle Dynamics</h1>
              <p className="vdesc">
                An immersive technical overview designed for automotive sales specialists. Understand the systems that separate performance vehicles from the rest.
              </p>
              <div className="vmeta">
                <span className="vmeta-item"><span className="vmeta-dot"></span>8 MIN ESTIMATED</span>
                <span className="vmeta-item"><span className="vmeta-dot"></span>3 INTERACTIVE COMPONENTS</span>
                <span className="vmeta-item"><span className="vmeta-dot"></span>ASSESSMENT INCLUDED</span>
              </div>
              <button 
                className="btn" 
                onClick={() => { setPhase('lesson'); window.scrollTo({ top: 0 }); }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                LAUNCH MODULE ▶
              </button>
            </div>
          </div>

          {/* LESSON PHASE */}
          <div className={`phase ${phase === 'lesson' ? 'on' : ''}`} id="pl">
            <p className="li">EXPLORE THE VEHICLE — SELECT A GLOWING COMPONENT TO BEGIN</p>

            <div 
              className="car-wrap" 
              ref={carRef}
              onMouseMove={(e) => {
                handleCarMouseMove(e);
                setIsCarHovering(true);
              }}
              onMouseLeave={() => setIsCarHovering(false)}
            >
              <div className="car-explorer">
                <img src="./assets/hero-real.png" className="car-base" alt="Vehicle Base" />
                <img 
                  src="./assets/hero-tech.png" 
                  className="car-scan" 
                  alt="Vehicle Scan" 
                  style={{
                    clipPath: isCarHovering ? `circle(150px at ${carMousePos.x}px ${carMousePos.y}px)` : 'circle(0px at 50% 50%)'
                  }}
                />
                
                {/* Engine Hotspot */}
                <button 
                  className="hs-btn" 
                  style={{left: '69.47%', top: '52.85%', '--accent': '#FF4D00'}} 
                  onClick={() => pickHotspot('engine')}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  01
                </button>

                {/* Aero Hotspot */}
                <button 
                  className="hs-btn" 
                  style={{left: '21.71%', top: '47.14%', '--accent': '#00C8F0'}} 
                  onClick={() => pickHotspot('aero')}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  02
                </button>

                {/* Cockpit Hotspot */}
                <button 
                  className="hs-btn" 
                  style={{left: '48.02%', top: '27.85%', '--accent': '#B89A3C'}} 
                  onClick={() => pickHotspot('cockpit')}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  03
                </button>
              </div>
            </div>

            <div 
              className="panel" 
              id="ipanel"
              style={{
                '--accent': activeHotspot ? ACCENT[activeHotspot] : 'var(--orange)',
                borderColor: activeHotspot ? `${ACCENT[activeHotspot]}28` : 'var(--border)'
              }}
            >
              {!activeHotspot && (
                <div className="panel-empty" id="pempty">
                  <span className="panel-hint">SELECT A HIGHLIGHTED COMPONENT ABOVE</span>
                </div>
              )}

              {/* ENGINE */}
              <div className={`pc ${activeHotspot === 'engine' ? 'on' : ''}`}>
                <div className="pl2" style={{color: '#FF4D00'}}>01 // POWERTRAIN SYSTEM</div>
                {activeHotspot === 'engine' && (
                  <video src="./assets/powertrain.mp4" autoPlay loop muted playsInline className="hs-video" />
                )}
              </div>

              {/* AERO */}
              <div className={`pc ${activeHotspot === 'aero' ? 'on' : ''}`}>
                <div className="pl2" style={{color: '#00C8F0'}}>02 // AERODYNAMIC SUITE</div>
                {activeHotspot === 'aero' && (
                  <video src="./assets/aero.mp4" autoPlay loop muted playsInline className="hs-video" />
                )}
              </div>

              {/* COCKPIT */}
              <div className={`pc ${activeHotspot === 'cockpit' ? 'on' : ''}`}>
                <div className="pl2" style={{color: '#B89A3C'}}>03 // DRIVER INTERFACE</div>
                {activeHotspot === 'cockpit' && (
                  <video src="./assets/cockpit.mp4" autoPlay loop muted playsInline className="hs-video" />
                )}
              </div>
            </div>

            <div className="pills">
              <button 
                className={`pill ${completedHotspots.has('engine') ? 'done' : ''}`} 
                style={{'--pc': '#FF4D00'}} 
                onClick={() => pickHotspot('engine')}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                01 POWERTRAIN
              </button>
              <button 
                className={`pill ${completedHotspots.has('aero') ? 'done' : ''}`} 
                style={{'--pc': '#00C8F0'}} 
                onClick={() => pickHotspot('aero')}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                02 AERODYNAMICS
              </button>
              <button 
                className={`pill ${completedHotspots.has('cockpit') ? 'done' : ''}`} 
                style={{'--pc': '#B89A3C'}} 
                onClick={() => pickHotspot('cockpit')}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                03 DRIVER INTERFACE
              </button>
            </div>
          </div>

          {/* COMPLETE PHASE */}
          <div className={`phase ${phase === 'complete' ? 'on' : ''}`} id="pf">
            <div className="grid"></div>
            <div className="fc">
              <div className="fbadge">MODULE COMPLETE</div>
              <h2 className="ftitle">All Systems Reviewed</h2>
              <div className="stats">
                <div className="stat"><div className="stat-v">3/3</div><div className="stat-l">Components</div></div>
                <div className="stat"><div className="stat-v">100%</div><div className="stat-l">Completion</div></div>
                <div className="stat"><div className="stat-v">8 min</div><div className="stat-l">Est. time</div></div>
              </div>
              <p className="fsub">
                You've explored the powertrain, aerodynamics, and adaptive chassis systems that define the high-performance driving experience.<br/><br/>
                <em style={{fontFamily: "'Cormorant Garamond',serif", fontSize: "1.05rem", opacity: 0.65}}>
                  This is what Apex eLearning looks like under the right creative direction.
                </em>
              </p>
              <a 
                className="fcta" 
                href="mailto:bhaskyoc@gmail.com"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <span style={{fontSize: "1rem"}}>■</span>
                LET'S BUILD THIS FOR APEX — RAMA VENKATA NANDAGIRI
              </a>
            </div>
          </div>

        </div>
      )}
    </>
  );
}
