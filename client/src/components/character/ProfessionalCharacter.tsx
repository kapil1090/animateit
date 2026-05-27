import React from 'react';
import { Group, Rect, Circle, Ellipse } from 'react-konva';
import type { ElementProperties } from '../../../../shared/types';

interface CharacterProps {
  properties: ElementProperties;
  isSelected?: boolean;
  onSelect?: () => void;
  expression?: 'happy' | 'sad' | 'neutral' | 'surprised';
  currentTime?: number;
}

export const ProfessionalCharacter: React.FC<CharacterProps> = ({
  properties,
  isSelected,
  onSelect,
  expression = 'neutral',
  currentTime = 0
}) => {
  const { position, scale, rotation, opacity, skinColor = '#FFDBAC', clothesColor = '#3B82F6' } = properties;

  // Procedural animations
  const blink = Math.sin(currentTime * 10) > 0.95;
  const breathing = Math.sin(currentTime * 2) * 2;
  const talkScale = Math.abs(Math.sin(currentTime * 15)) * 0.5 + 0.5;

  return (
    <Group
      x={position.x}
      y={position.y}
      scaleX={scale.x}
      scaleY={scale.y}
      rotation={rotation}
      opacity={opacity}
      onClick={onSelect}
      onTap={onSelect}
      draggable
    >
      {/* Legs */}
      <Rect x={-15} y={80} width={10} height={40} fill="#333" cornerRadius={5} />
      <Rect x={5} y={80} width={10} height={40} fill="#333" cornerRadius={5} />

      {/* Body with breathing */}
      <Rect
        x={-25}
        y={20 + breathing}
        width={50}
        height={70 - breathing}
        fill={clothesColor}
        cornerRadius={15}
      />

      {/* Arms */}
      <Rect x={-35} y={25 + breathing} width={10} height={45} fill={skinColor} cornerRadius={5} rotation={10 + breathing} />
      <Rect x={25} y={25 + breathing} width={10} height={45} fill={skinColor} cornerRadius={5} rotation={-10 - breathing} />

      {/* Head */}
      <Circle y={breathing} radius={30} fill={ skinColor } />

      {/* Hair */}
      <Ellipse y={-15 + breathing} radiusX={32} radiusY={20} fill="#4B2C20" />

      {/* Eyes with blinking */}
      {!blink ? (
        <>
          <Circle x={-10} y={-5 + breathing} radius={3} fill="#000" />
          <Circle x={10} y={-5 + breathing} radius={3} fill="#000" />
        </>
      ) : (
        <>
          <Rect x={-13} y={-5 + breathing} width={6} height={1} fill="#000" />
          <Rect x={7} y={-5 + breathing} width={6} height={1} fill="#000" />
        </>
      )}

      {/* Mouth with talk animation if active */}
      <Group y={10 + breathing}>
        {expression === 'happy' && (
          <Ellipse x={0} y={0} radiusX={8} radiusY={4 * talkScale} fill="#000" />
        )}
        {expression === 'neutral' && (
          <Rect x={-5} y={0} width={10} height={2 * talkScale} fill="#000" />
        )}
        {expression === 'sad' && (
          <Ellipse x={0} y={5} radiusX={8} radiusY={4} fill="#000" />
        )}
      </Group>

      {/* Selection Highlight */}
      {isSelected && (
        <Rect
          x={-40}
          y={-35 + breathing}
          width={80}
          height={160}
          stroke="#3B82F6"
          strokeWidth={2}
          dash={[5, 5]}
        />
      )}
    </Group>
  );
};
