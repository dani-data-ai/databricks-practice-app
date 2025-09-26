import React from 'react';

interface BadgeWatermarkProps {
  opacity?: number;
  size?: number;
  count?: number;
}

export const BadgeWatermark = React.memo(function BadgeWatermark({ opacity = 0.15, size = 120, count = 8 }: BadgeWatermarkProps) {
  try {
    const safeOpacity = Math.max(0.05, Math.min(0.3, opacity));
    const safeSize = Math.max(80, Math.min(300, size));
    const safeCount = Math.max(4, Math.min(20, count));

    const badgePositions = [];
    for (let i = 0; i < safeCount; i++) {
      badgePositions.push({
        id: i,
        top: Math.random() * 70 + 15,
        left: Math.random() * 70 + 15,
        rotate: Math.random() * 360,
        scale: Math.random() * 0.4 + 0.8,
        delay: Math.random() * 10
      });
    }

    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{ opacity: safeOpacity }}>
        {badgePositions.map((badge) => (
          <div
            key={badge.id}
            className="absolute animate-pulse-slow"
            style={{
              top: `${badge.top}%`,
              left: `${badge.left}%`,
              width: `${safeSize}px`,
              height: `${safeSize}px`,
              transform: `translate(-50%, -50%) rotate(${badge.rotate}deg) scale(${badge.scale})`,
              animationDelay: `${badge.delay}s`,
              animationDuration: '6s'
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
              <circle cx="100" cy="100" r="95" fill="none" stroke="#2A5B6B" strokeWidth="6" strokeDasharray="10,5" opacity="0.8" />
              <path d="M100 25 L145 45 L145 95 L135 130 L100 150 L65 130 L55 95 L55 45 Z" fill="#4A90A4" stroke="#2A5B6B" strokeWidth="3" opacity="0.9" />
              <circle cx="100" cy="70" r="4" fill="#FFD700" opacity="0.9" />
              <text x="100" y="115" textAnchor="middle" fontSize="12" fill="#2A5B6B" fontWeight="bold" opacity="0.8">DB</text>
            </svg>
          </div>
        ))}
      </div>
    );
  } catch (error) {
    console.warn('BadgeWatermark error:', error);
    return null;
  }
});