import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const CarbonWheelSVG = () => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
    <defs>
      <pattern id="cf" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
        <rect width="5" height="5" fill="#1a1a1a"/>
        <rect x="0" y="0" width="2.5" height="2.5" fill="#212121"/>
        <rect x="2.5" y="2.5" width="2.5" height="2.5" fill="#212121"/>
      </pattern>

      <linearGradient id="rimG" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#1e1e1e"/>
        <stop offset="22%"  stopColor="#666"/>
        <stop offset="48%"  stopColor="#e8e8e8"/>
        <stop offset="72%"  stopColor="#555"/>
        <stop offset="100%" stopColor="#111"/>
      </linearGradient>

      <linearGradient id="spokeG" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#0d0d0d"/>
        <stop offset="35%"  stopColor="#3a3a3a"/>
        <stop offset="58%"  stopColor="#6a6a6a"/>
        <stop offset="100%" stopColor="#0d0d0d"/>
      </linearGradient>

      <radialGradient id="hubG" cx="40%" cy="35%" r="65%">
        <stop offset="0%"   stopColor="#666"/>
        <stop offset="45%"  stopColor="#222"/>
        <stop offset="100%" stopColor="#080808"/>
      </radialGradient>

      <filter id="glow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feFlood floodColor="white" floodOpacity="0.25" result="c"/>
        <feComposite in="c" in2="blur" operator="in" result="g"/>
        <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    {/* Outer glow halo */}
    <circle cx="100" cy="100" r="96" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.15"/>

    {/* Tire outer */}
    <circle cx="100" cy="100" r="91" fill="#111"/>

    {/* Rim — metallic stroke */}
    <circle cx="100" cy="100" r="91" fill="none" stroke="url(#rimG)" strokeWidth="7"/>

    {/* Carbon rim body */}
    <circle cx="100" cy="100" r="87" fill="url(#cf)"/>

    {/* Inner rim */}
    <circle cx="100" cy="100" r="77" fill="none" stroke="#3a3a3a" strokeWidth="1"/>
    <circle cx="100" cy="100" r="76" fill="#0c0c0c"/>

    {/* 5 spokes — manually computed trapezoids at 0°/72°/144°/216°/288° */}
    <path d="M 115 106 L 176 112 L 176 88 L 115 94 Z" fill="url(#cf)" stroke="#4a4a4a" strokeWidth="0.6"/>
    <path d="M 98.9 116.1 L 112.1 176 L 134.9 168.6 L 110.3 112.4 Z" fill="url(#cf)" stroke="#4a4a4a" strokeWidth="0.6"/>
    <path d="M 84.3 104 L 31.5 135 L 45.6 154.4 L 91.4 113.7 Z" fill="url(#cf)" stroke="#4a4a4a" strokeWidth="0.6"/>
    <path d="M 91.4 86.3 L 45.6 45.6 L 31.5 65 L 84.3 96 Z" fill="url(#cf)" stroke="#4a4a4a" strokeWidth="0.6"/>
    <path d="M 110.3 87.6 L 134.9 31.4 L 112.1 24 L 98.9 83.9 Z" fill="url(#cf)" stroke="#4a4a4a" strokeWidth="0.6"/>

    {/* Spoke highlight edges */}
    <path d="M 115 106 L 176 112 L 176 88 L 115 94 Z" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.18"/>
    <path d="M 98.9 116.1 L 112.1 176 L 134.9 168.6 L 110.3 112.4 Z" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.18"/>
    <path d="M 84.3 104 L 31.5 135 L 45.6 154.4 L 91.4 113.7 Z" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.18"/>
    <path d="M 91.4 86.3 L 45.6 45.6 L 31.5 65 L 84.3 96 Z" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.18"/>
    <path d="M 110.3 87.6 L 134.9 31.4 L 112.1 24 L 98.9 83.9 Z" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.18"/>

    {/* Hub */}
    <circle cx="100" cy="100" r="17" fill="url(#hubG)" stroke="#606060" strokeWidth="1.5" filter="url(#glow)"/>
    <circle cx="100" cy="100" r="11" fill="#090909" stroke="#2e2e2e" strokeWidth="1"/>
    <circle cx="100" cy="100" r="6.5" fill="#131313" stroke="#3a3a3a" strokeWidth="0.5"/>
    <circle cx="100" cy="100" r="3.5" fill="#1c1c1c"/>

    {/* 5 bolt holes */}
    <circle cx="100" cy="87" r="2.2" fill="#060606" stroke="#333" strokeWidth="0.5"/>
    <circle cx="112.4" cy="96.2" r="2.2" fill="#060606" stroke="#333" strokeWidth="0.5"/>
    <circle cx="107.6" cy="110.6" r="2.2" fill="#060606" stroke="#333" strokeWidth="0.5"/>
    <circle cx="92.4" cy="110.6" r="2.2" fill="#060606" stroke="#333" strokeWidth="0.5"/>
    <circle cx="87.6" cy="96.2" r="2.2" fill="#060606" stroke="#333" strokeWidth="0.5"/>

    {/* Rim sheen arc */}
    <circle cx="100" cy="100" r="91" fill="none" stroke="white" strokeWidth="1.5" strokeOpacity="0.2" strokeDasharray="28 245"/>
    <circle cx="100" cy="100" r="91" fill="none" stroke="white" strokeWidth="0.6" strokeOpacity="0.08" strokeDasharray="12 260" strokeDashoffset="40"/>
  </svg>
);

const SpeedRing = () => (
  <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      const r1 = 105, r2 = i % 3 === 0 ? 145 : 130;
      return (
        <line
          key={i}
          x1={(200 + r1 * Math.cos(a)).toFixed(1)}
          y1={(200 + r1 * Math.sin(a)).toFixed(1)}
          x2={(200 + r2 * Math.cos(a)).toFixed(1)}
          y2={(200 + r2 * Math.sin(a)).toFixed(1)}
          stroke="white"
          strokeWidth={i % 3 === 0 ? 1.5 : 0.7}
          strokeOpacity={i % 3 === 0 ? 0.55 : 0.2}
        />
      );
    })}
  </svg>
);

export default function PageTransition() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const isFirst = useRef(true);
  const DURATION = 520;

  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return; }
    setVisible(true);
    setAnimKey(k => k + 1);
    const t = setTimeout(() => setVisible(false), DURATION);
    return () => clearTimeout(t);
  }, [location.pathname]);

  if (!visible) return null;

  const dur = `${DURATION}ms`;
  const ease = 'cubic-bezier(0.4,0,0.2,1)';

  return (
    <div
      key={animKey}
      className="fixed inset-0 z-[99999] flex items-center justify-center pointer-events-none"
    >
      {/* Dark overlay flash */}
      <div
        className="absolute inset-0 bg-[#0a0a0a]"
        style={{ animation: `overlayFlash ${dur} ${ease} forwards` }}
      />

      {/* Speed lines ring — expands outward */}
      <div
        className="absolute"
        style={{ width: 260, height: 260, animation: `speedRing ${dur} linear forwards` }}
      >
        <SpeedRing />
      </div>

      {/* Wheel — scale wrapper */}
      <div
        className="relative"
        style={{ width: 185, height: 185, animation: `wheelScale ${dur} ${ease} forwards` }}
      >
        {/* Glow halo ring */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ boxShadow: '0 0 20px 4px rgba(255,255,255,0.08)' }}
        />

        {/* Spin wrapper */}
        <div style={{ width: '100%', height: '100%', animation: `wheelSpin ${dur} linear forwards`, filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.2))' }}>
          <CarbonWheelSVG />
        </div>
      </div>
    </div>
  );
}
