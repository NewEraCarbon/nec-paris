import React from 'react';

// Adjustable parameters
const GRID_ROWS = 7; // Number of rows in the grid
const GRID_COLS = 25; // Number of columns in the grid
const DOT_SIZE = 'w-1.5 h-1.5'; // Size of each dot (Tailwind classes)
const GAP_SIZE = 'gap-0.5'; // Gap between dots (Tailwind classes)
const SCALE = 1; // Scale factor for the entire grid (1 = normal size)
const MIN_ANIMATION_DURATION = 3; // Minimum animation duration in seconds
const MAX_ANIMATION_DURATION = 7; // Maximum animation duration in seconds
const LOGO_OPACITY_MIN = 0.4; // Minimum opacity for logo dots
const LOGO_OPACITY_MAX = 0.9; // Maximum opacity for logo dots
const BACKGROUND_OPACITY_MAX = 0; // Maximum opacity for background dots
const BACKGROUND_ANIMATION_PROBABILITY = 0.8; // Probability (0-1) that a background dot will animate
const smallLogo = [
  //   n                     e                     c
  [0,1,0,1,1,1,0,  0,0,  0,1,1,1,1,1,0,  0,0,  0,1,1,1,1,1,0],
  [1,1,1,1,1,1,1,  0,0,  1,1,1,1,1,1,1,  0,0,  1,1,1,1,1,1,0],
  [1,1,0,0,0,1,1,  0,0,  1,1,0,0,0,1,1,  0,0,  1,1,0,0,0,0,0],
  [1,1,0,0,0,1,1,  0,0,  1,1,1,1,1,1,1,  0,0,  1,1,0,0,0,0,0],
  [1,1,0,0,0,1,1,  0,0,  1,1,0,0,0,0,0,  0,0,  1,1,0,0,0,0,0],
  [1,1,0,0,0,1,1,  0,0,  1,1,1,0,0,1,1,  0,0,  1,1,1,1,1,1,0],
  [1,1,0,0,0,1,1,  0,0,  0,1,1,1,1,1,1,  0,0,  0,1,1,1,1,1,0]
];

// Generate the full grid matrix, centering the logo
const logoMatrix = Array(GRID_ROWS).fill().map((_, rowIndex) => {
  if (rowIndex < smallLogo.length) {
    const row = smallLogo[rowIndex];
    const paddingLeft = Math.floor((GRID_COLS - row.length) / 2);
    const paddingRight = GRID_COLS - row.length - paddingLeft;
    return Array(paddingLeft).fill(0).concat(row, Array(paddingRight).fill(0));
  } else {
    return Array(GRID_COLS).fill(0);
  }
});

const NavLogo = () => {
  return (
    <div className="relative group" style={{ transform: `scale(${SCALE})` }}>
      <style>
        {`
          @keyframes pulseLogo {
            0%, 100% { opacity: ${LOGO_OPACITY_MIN}; box-shadow: none; }
            50% { opacity: ${LOGO_OPACITY_MAX}; }
          }
          @keyframes twinkleBackground {
            0%, 100% { opacity: 0; }
            50% { opacity: ${BACKGROUND_OPACITY_MAX}; }
          }
        `}
      </style>

      {/* J'ai réduit le gap ici */}
      <div className={`flex flex-col ${GAP_SIZE}`}>
        {logoMatrix.map((row, rowIndex) => (
          <div key={rowIndex} className={`flex ${GAP_SIZE}`}>
            {row.map((cell, colIndex) => {
              const isLogoDot = cell === 1;
              const shouldAnimate = isLogoDot || Math.random() < BACKGROUND_ANIMATION_PROBABILITY;
              const randomDelay = shouldAnimate ? `${(Math.random() * -5).toFixed(2)}s` : '0s';
              const randomDuration = shouldAnimate ? `${(Math.random() * (MAX_ANIMATION_DURATION - MIN_ANIMATION_DURATION) + MIN_ANIMATION_DURATION).toFixed(2)}s` : '0s';

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  /* J'ai réduit la taille des points à w-2 h-2 (8px) */
                  className={`${DOT_SIZE} rounded-full transition-all duration-700 ${
                    isLogoDot ? 'bg-white' : 'bg-zinc-600'
                  }`}
                  style={{
                    animationName: shouldAnimate ? (isLogoDot ? 'pulseLogo' : 'twinkleBackground') : 'none',
                    animationDuration: randomDuration,
                    animationDelay: randomDelay,
                    animationIterationCount: 'infinite',
                    animationTimingFunction: 'ease-in-out',
                    opacity: shouldAnimate ? (isLogoDot ? LOGO_OPACITY_MIN : 0) : 0,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NavLogo;