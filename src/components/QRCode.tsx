/**
 * QRCode - SVG-based QR code display
 * Generates a deterministic QR-like pattern from booking ID
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { COLORS } from '../utils/theme';

interface QRCodeProps {
  value: string;
  size?: number;
}

const QRCode: React.FC<QRCodeProps> = ({ value, size = 160 }) => {
  // Generate a deterministic QR-like pattern from the value string
  const gridSize = 21;
  const cellSize = size / gridSize;
  const cells: { x: number; y: number }[] = [];

  // Simple hash function to generate pattern
  const hash = (str: string, x: number, y: number): boolean => {
    const code = str.charCodeAt((x * gridSize + y) % str.length);
    return ((code * (x + 1) * (y + 1)) % 7) < 3;
  };

  // Finder patterns (3 corners)
  const addFinderPattern = (startX: number, startY: number) => {
    for (let x = 0; x < 7; x++) {
      for (let y = 0; y < 7; y++) {
        if (
          x === 0 || x === 6 || y === 0 || y === 6 || // outer border
          (x >= 2 && x <= 4 && y >= 2 && y <= 4) // inner square
        ) {
          cells.push({ x: startX + x, y: startY + y });
        }
      }
    }
  };

  addFinderPattern(0, 0);
  addFinderPattern(gridSize - 7, 0);
  addFinderPattern(0, gridSize - 7);

  // Data pattern
  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      // Skip finder pattern areas
      if (
        (x < 8 && y < 8) ||
        (x >= gridSize - 8 && y < 8) ||
        (x < 8 && y >= gridSize - 8)
      ) continue;
      
      if (hash(value, x, y)) {
        cells.push({ x, y });
      }
    }
  }

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* White background */}
        <Rect x={0} y={0} width={size} height={size} fill="white" rx={4} />
        {/* QR cells */}
        {cells.map((cell, i) => (
          <Rect
            key={i}
            x={cell.x * cellSize}
            y={cell.y * cellSize}
            width={cellSize}
            height={cellSize}
            fill="black"
          />
        ))}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default QRCode;
