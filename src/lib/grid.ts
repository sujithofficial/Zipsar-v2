import React from 'react';

/**
 * Generates absolute positioning styles based on a 24x24 grid.
 * @param x - The left position (0-24)
 * @param y - The top position (0-24)
 * @param w - The width (0-24)
 * @param h - The height (0-24)
 */
export const grid = (x: number, y: number, w: number, h: number): React.CSSProperties => {
  return {
    position: 'absolute',
    left: `${(x / 24) * 100}%`,
    top: `${(y / 24) * 100}%`,
    width: `${(w / 24) * 100}%`,
    height: `${(h / 24) * 100}%`,
  };
};
