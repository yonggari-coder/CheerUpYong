'use client';

import { STAGE_NAMES } from '@/types';

// 픽셀 아트 캐릭터 - 단계 1(씨앗), 5(꽃), 10(마스터)
// 각 행은 픽셀 그리드의 한 줄, 숫자는 컬러 인덱스

const PALETTES: Record<number, Record<number, string>> = {
  1: { 0: 'transparent', 1: '#8B4513', 2: '#228B22', 3: '#90EE90', 4: '#654321' },
  5: { 0: 'transparent', 1: '#228B22', 2: '#FF69B4', 3: '#FFD700', 4: '#8B4513', 5: '#FF1493', 6: '#90EE90' },
  10: { 0: 'transparent', 1: '#FFD700', 2: '#FF4500', 3: '#4169E1', 4: '#FFFFFF', 5: '#8B0000', 6: '#FFA500', 7: '#9400D3' },
};

const SPRITES: Record<number, number[][]> = {
  1: [
    [0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0],
    [0,0,0,3,3,0,0,0],
    [0,0,0,2,2,0,0,0],
    [0,0,0,2,0,0,0,0],
    [0,0,4,1,1,4,0,0],
    [0,4,1,1,1,1,4,0],
    [0,0,4,4,4,4,0,0],
  ],
  5: [
    [0,0,0,5,5,0,0,0],
    [0,0,5,2,2,5,0,0],
    [0,5,2,3,3,2,5,0],
    [0,0,5,2,2,5,0,0],
    [0,0,0,1,1,0,0,0],
    [0,0,6,1,1,6,0,0],
    [0,0,0,1,0,0,0,0],
    [0,4,4,4,4,4,4,0],
  ],
  10: [
    [0,0,1,1,1,1,0,0],
    [0,1,6,1,1,6,1,0],
    [0,0,1,4,4,1,0,0],
    [0,0,4,3,3,4,0,0],
    [0,7,5,2,2,5,7,0],
    [0,0,5,2,2,5,0,0],
    [0,0,2,0,0,2,0,0],
    [0,1,1,0,0,1,1,0],
  ],
};

function getSpriteForStage(stage: number): { sprite: number[][]; palette: Record<number, string> } {
  if (stage <= 3) return { sprite: SPRITES[1], palette: PALETTES[1] };
  if (stage <= 7) return { sprite: SPRITES[5], palette: PALETTES[5] };
  return { sprite: SPRITES[10], palette: PALETTES[10] };
}

interface CharacterProps {
  stage: number;
  level: number;
  animate?: boolean;
}

export default function Character({ stage, level, animate }: CharacterProps) {
  const { sprite, palette } = getSpriteForStage(stage);
  const pixelSize = 12;
  const gridSize = 8;

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`relative ${animate ? 'animate-bounce' : ''}`}
        style={{ width: gridSize * pixelSize, height: gridSize * pixelSize }}
      >
        {sprite.map((row, y) =>
          row.map((colorIdx, x) => {
            if (colorIdx === 0) return null;
            return (
              <div
                key={`${x}-${y}`}
                style={{
                  position: 'absolute',
                  left: x * pixelSize,
                  top: y * pixelSize,
                  width: pixelSize,
                  height: pixelSize,
                  backgroundColor: palette[colorIdx],
                }}
              />
            );
          })
        )}
      </div>
      <div className="text-center">
        <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
          {STAGE_NAMES[stage]} (Lv.{level})
        </p>
      </div>
    </div>
  );
}
