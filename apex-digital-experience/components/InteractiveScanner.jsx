import React, { useState, useEffect } from 'react';

export default function InteractiveScanner() {
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    let interval;
    if (scanning) {
      interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            setScanning(false);
            return 100;
          }
          return prev + 1;
        });
      }, 30);
    }
    return () => clearInterval(interval);
  }, [scanning]);

  const startScan = () => {
    setScanning(true);
    setScanProgress(0);
  };

  return (
    <div className="scanner-container">
      <div className={`scanner-display ${scanning ? 'active' : ''} ${scanProgress === 100 ? 'complete' : ''}`}>
        <div 
          className="scan-line" 
          style={{ 
            top: `${scanProgress}%`, 
            opacity: scanning ? 1 : 0,
            boxShadow: `0 0 20px 5px var(--accent-glow)`
          }}
        ></div>
        
        <div className="grid-overlay"></div>
        
        <div className="scan-content">
          {scanProgress === 100 ? (
            <h2 className="scan-complete">ANALYSIS COMPLETE</h2>
          ) : scanning ? (
            <div className="scanning-indicator">
              <h2 className="scanning-text">SCANNING...</h2>
              <span className="percentage">{scanProgress}%</span>
            </div>
          ) : (
            <h2 className="idle-text">SYSTEM STANDBY</h2>
          )}
        </div>
      </div>
      
      <button 
        className={`scan-button ${scanning ? 'processing' : ''}`} 
        onClick={startScan}
        disabled={scanning}
      >
        <span className="button-text">
          {scanProgress === 100 ? 'RE-INITIATE SEQUENCE' : scanning ? 'PROCESSING DATA' : 'INITIATE CORE SCAN'}
        </span>
        <div className="button-glow"></div>
      </button>

      <style jsx>{`
        .scanner-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          font-family: 'Outfit', sans-serif;
        }
        
        .scanner-display {
          width: 100%;
          height: 280px;
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 16px;
          position: relative;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.4s ease;
          box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.8);
        }
        
        .scanner-display.active {
          border-color: rgba(212, 175, 55, 0.6);
          box-shadow: inset 0 0 50px rgba(212, 175, 55, 0.1), 0 0 30px rgba(212, 175, 55, 0.1);
        }
        
        .scanner-display.complete {
          border-color: rgba(212, 175, 55, 0.8);
          box-shadow: inset 0 0 60px rgba(212, 175, 55, 0.15), 0 0 40px rgba(212, 175, 55, 0.2);
        }
        
        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(212, 175, 55, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.05) 1px, transparent 1px);
          background-size: 20px 20px;
          z-index: 1;
          pointer-events: none;
        }
        
        .scan-line {
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--accent);
          transition: top 0.03s linear;
          z-index: 10;
        }
        
        .scan-content {
          position: relative;
          z-index: 5;
          text-align: center;
        }
        
        .scan-content h2 {
          font-weight: 300;
          letter-spacing: 6px;
          color: var(--accent);
          margin: 0;
          text-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
        }
        
        .idle-text {
          opacity: 0.5;
        }
        
        .scanning-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        
        .percentage {
          font-size: 3rem;
          font-weight: 600;
          color: #fff;
          font-variant-numeric: tabular-nums;
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
        }
        
        .scan-button {
          margin-top: 3rem;
          padding: 1.2rem 4rem;
          background: rgba(212, 175, 55, 0.05);
          border: 1px solid var(--accent);
          color: var(--accent);
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          font-weight: 400;
          letter-spacing: 3px;
          cursor: pointer;
          border-radius: 40px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          text-transform: uppercase;
        }
        
        .scan-button:hover:not(:disabled) {
          background: var(--accent);
          color: var(--background);
          box-shadow: 0 0 30px var(--accent-glow);
          transform: scale(1.05);
        }
        
        .scan-button:active:not(:disabled) {
          transform: scale(0.98);
        }
        
        .scan-button:disabled {
          border-color: rgba(212, 175, 55, 0.3);
          color: rgba(212, 175, 55, 0.5);
          cursor: not-allowed;
          transform: none;
        }
        
        .button-glow {
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transform: skewX(-20deg);
        }
        
        .scan-button:hover:not(:disabled) .button-glow {
          animation: shine 1.5s infinite;
        }
        
        @keyframes shine {
          100% {
            left: 200%;
          }
        }
      `}</style>
    </div>
  );
}
