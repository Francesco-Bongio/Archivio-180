import React from 'react';
import type { DartSetup } from '../types/darts';

interface DartDiagramProps {
  dart: DartSetup;
  showDimensions?: boolean;
  compact?: boolean;
  className?: string;
}

function getBarrelPath(
  xStart: number,
  barrelLen: number,
  halfH: number,
  shape: DartSetup['shape'],
  centerY: number,
): string {
  const xEnd = xStart + barrelLen;
  if (shape === 'torpedo') {
    const peak = xStart + barrelLen * 0.34;
    return [
      `M ${xStart} ${centerY - halfH * 0.42}`,
      `Q ${xStart + barrelLen * 0.14} ${centerY - halfH * 1.02} ${peak} ${centerY - halfH}`,
      `L ${xStart + barrelLen * 0.72} ${centerY - halfH * 0.92}`,
      `Q ${xStart + barrelLen * 0.9} ${centerY - halfH * 0.7} ${xEnd} ${centerY - halfH * 0.52}`,
      `L ${xEnd} ${centerY + halfH * 0.52}`,
      `Q ${xStart + barrelLen * 0.9} ${centerY + halfH * 0.7} ${xStart + barrelLen * 0.72} ${centerY + halfH * 0.92}`,
      `L ${peak} ${centerY + halfH}`,
      `Q ${xStart + barrelLen * 0.14} ${centerY + halfH * 1.02} ${xStart} ${centerY + halfH * 0.42}`,
      'Z',
    ].join(' ');
  }
  if (shape === 'bomb') {
    const mid = xStart + barrelLen * 0.42;
    return [
      `M ${xStart} ${centerY - halfH * 0.38}`,
      `C ${xStart + barrelLen * 0.18} ${centerY - halfH * 1.15}, ${mid} ${centerY - halfH * 1.15}, ${xStart + barrelLen * 0.75} ${centerY - halfH * 0.78}`,
      `L ${xEnd} ${centerY - halfH * 0.48}`,
      `L ${xEnd} ${centerY + halfH * 0.48}`,
      `L ${xStart + barrelLen * 0.75} ${centerY + halfH * 0.78}`,
      `C ${mid} ${centerY + halfH * 1.15}, ${xStart + barrelLen * 0.18} ${centerY + halfH * 1.15}, ${xStart} ${centerY + halfH * 0.38}`,
      'Z',
    ].join(' ');
  }
  if (shape === 'scalloped') {
    const s1 = xStart + barrelLen * 0.35;
    const sMid = xStart + barrelLen * 0.58;
    const s2 = xStart + barrelLen * 0.8;
    return [
      `M ${xStart} ${centerY - halfH * 0.42}`,
      `Q ${xStart + barrelLen * 0.15} ${centerY - halfH} ${s1} ${centerY - halfH}`,
      `Q ${sMid} ${centerY - halfH * 0.58} ${s2} ${centerY - halfH * 0.92}`,
      `L ${xEnd} ${centerY - halfH * 0.56}`,
      `L ${xEnd} ${centerY + halfH * 0.56}`,
      `L ${s2} ${centerY + halfH * 0.92}`,
      `Q ${sMid} ${centerY + halfH * 0.58} ${s1} ${centerY + halfH}`,
      `Q ${xStart + barrelLen * 0.15} ${centerY + halfH} ${xStart} ${centerY + halfH * 0.42}`,
      'Z',
    ].join(' ');
  }
  if (shape === 'tapered') {
    const peak = xStart + barrelLen * 0.28;
    return [
      `M ${xStart} ${centerY - halfH * 0.45}`,
      `L ${peak} ${centerY - halfH}`,
      `L ${xStart + barrelLen * 0.88} ${centerY - halfH * 0.74}`,
      `L ${xEnd} ${centerY - halfH * 0.52}`,
      `L ${xEnd} ${centerY + halfH * 0.52}`,
      `L ${xStart + barrelLen * 0.88} ${centerY + halfH * 0.74}`,
      `L ${peak} ${centerY + halfH}`,
      `L ${xStart} ${centerY + halfH * 0.45}`,
      'Z',
    ].join(' ');
  }
  // straight
  return [
    `M ${xStart} ${centerY - halfH * 0.48}`,
    `L ${xStart + 10} ${centerY - halfH * 0.86}`,
    `L ${xEnd - 6} ${centerY - halfH * 0.86}`,
    `L ${xEnd} ${centerY - halfH * 0.56}`,
    `L ${xEnd} ${centerY + halfH * 0.56}`,
    `L ${xEnd - 6} ${centerY + halfH * 0.86}`,
    `L ${xStart + 10} ${centerY + halfH * 0.86}`,
    `L ${xStart} ${centerY + halfH * 0.48}`,
    'Z',
  ].join(' ');
}

const DartDiagramInner: React.FC<DartDiagramProps> = ({
  dart,
  showDimensions = true,
  compact = false,
  className = '',
}) => {
  const centerY = compact ? 38 : 66;
  const viewH = compact ? 76 : 142;

  // Proportional scaling so Taylor's 41mm bomb looks distinct from Anderson's 52.3mm straight
  const pointLen = dart.pointType.includes('40') ? 96 : dart.pointType.includes('32') ? 76 : 64;
  const barrelLen = Math.max(96, Math.min(182, dart.lengthMm * 3.1));
  const halfH = Math.max(9.5, Math.min(16.5, dart.diameterMm * 2.0));
  const shaftLen = dart.shaft.toLowerCase().includes('extra long') || dart.shaft.includes('XL')
    ? 112
    : dart.shaft.toLowerCase().includes('medium')
      ? 92
      : 72;
  const isSmallFlight = dart.flight.toLowerCase().includes('vapor') || dart.flight.toLowerCase().includes('pear');
  const flightW = isSmallFlight ? 56 : 74;
  const flightH = isSmallFlight ? 23 : 33;

  const totalWidth = pointLen + barrelLen + shaftLen + flightW;
  const xPointStart = Math.max(24, (520 - totalWidth) / 2);
  const xBarrelStart = xPointStart + pointLen;
  const xShaftStart = xBarrelStart + barrelLen;
  const xFlightStart = xShaftStart + shaftLen - 16;

  const isBlackPoint = dart.pointType.toLowerCase().includes('black') || dart.pointType.toLowerCase().includes('nero');
  const isGoldPoint = dart.pointType.toLowerCase().includes('gold');
  const pointColor = isGoldPoint ? '#B4881E' : isBlackPoint ? '#25262A' : '#949BA4';

  const barrelPath = getBarrelPath(xBarrelStart, barrelLen, halfH, dart.shape, centerY);
  const clipId = `barrel-clip-${dart.id.replace(/[^a-zA-Z0-9]/g, '')}-${compact ? 'c' : 'f'}`;
  const gradId = `barrel-grad-${dart.id.replace(/[^a-zA-Z0-9]/g, '')}-${compact ? 'c' : 'f'}`;

  const ringPositions: number[] = [];
  if (!compact) {
    const step = dart.grip === 'micro' ? 4.5 : dart.grip === 'pixel' ? 7 : 6.5;
    for (let x = xBarrelStart + 14; x < xBarrelStart + barrelLen - 10; x += step) {
      ringPositions.push(x);
    }
  }

  let compactGripPath = '';
  if (compact) {
    const step = dart.grip === 'micro' ? 9 : 11;
    const cmds: string[] = [];
    for (let x = xBarrelStart + 14; x < xBarrelStart + barrelLen - 10; x += step) {
      if (dart.grip === 'knurled') {
        cmds.push(`M${x.toFixed(1)} ${centerY - 18}l6 36m0-36l-6 36`);
      } else {
        cmds.push(`M${x.toFixed(1)} ${centerY - 18}v36`);
      }
    }
    compactGripPath = cmds.join('');
  }

  return (
    <div className={`w-full select-none ${className}`}>
      <svg
        viewBox={`0 0 520 ${viewH}`}
        className="w-full h-auto block"
        role="img"
        aria-label={`Schema tecnico freccetta ${dart.brand} ${dart.model}, ${dart.weightGrams} grammi`}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={barrelPath} />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
            <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="68%" stopColor="#000000" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
          </linearGradient>
        </defs>

        {/* Subtle technical axis baseline */}
        {!compact && (
          <line
            x1="16"
            y1={centerY}
            x2="504"
            y2={centerY}
            stroke="#C8C1B2"
            strokeWidth="0.7"
            strokeDasharray="4 4"
          />
        )}

        {/* Steel Point */}
        <polygon
          points={`${xPointStart},${centerY} ${xBarrelStart + 2},${centerY - 3.2} ${xBarrelStart + 2},${centerY + 3.2}`}
          fill={pointColor}
        />

        {/* Barrel Body */}
        <path d={barrelPath} fill={dart.barrelColor} stroke="#171614" strokeWidth="0.8" />

        {/* Grip cuts clipped inside barrel */}
        <g clipPath={`url(#${clipId})`}>
          {compact ? (
            <path
              d={compactGripPath}
              stroke="#171614"
              strokeOpacity={dart.grip === 'knurled' ? '0.35' : '0.4'}
              strokeWidth={dart.grip === 'micro' ? '1.1' : '1.6'}
              fill="none"
            />
          ) : (
            ringPositions.map((rx, idx) => {
              if (dart.grip === 'knurled') {
                return (
                  <g key={rx}>
                    <line
                      x1={rx}
                      y1={centerY - 22}
                      x2={rx + 6}
                      y2={centerY + 22}
                      stroke="#171614"
                      strokeOpacity="0.38"
                      strokeWidth="1.2"
                    />
                    <line
                      x1={rx + 6}
                      y1={centerY - 22}
                      x2={rx}
                      y2={centerY + 22}
                      stroke="#171614"
                      strokeOpacity="0.32"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              }
              if (dart.grip === 'pixel') {
                return (
                  <g key={rx}>
                    <rect
                      x={rx}
                      y={centerY - halfH * 0.72}
                      width="3"
                      height={halfH * 0.34}
                      fill={idx % 3 === 0 ? dart.accentColor : '#171614'}
                      fillOpacity={idx % 3 === 0 ? 0.75 : 0.42}
                    />
                    <rect
                      x={rx + 1.5}
                      y={centerY - halfH * 0.16}
                      width="3"
                      height={halfH * 0.32}
                      fill="#171614"
                      fillOpacity="0.45"
                    />
                    <rect
                      x={rx}
                      y={centerY + halfH * 0.38}
                      width="3"
                      height={halfH * 0.34}
                      fill={idx % 3 === 0 ? dart.accentColor : '#171614'}
                      fillOpacity={idx % 3 === 0 ? 0.75 : 0.42}
                    />
                  </g>
                );
              }
              // Leave smooth middle gap on dual-cut / signature ringed barrels
              const isMiddleGap =
                idx > Math.floor(ringPositions.length * 0.42) &&
                idx < Math.floor(ringPositions.length * 0.56);
              if (dart.grip === 'dual-cut' && isMiddleGap) {
                return (
                  <rect
                    key={rx}
                    x={rx}
                    y={centerY - 22}
                    width="3"
                    height="44"
                    fill={dart.accentColor}
                    fillOpacity="0.7"
                  />
                );
              }
              return (
                <line
                  key={rx}
                  x1={rx}
                  y1={centerY - 22}
                  x2={rx}
                  y2={centerY + 22}
                  stroke={idx % 4 === 0 ? dart.accentColor : '#171614'}
                  strokeOpacity={idx % 4 === 0 ? 0.72 : 0.36}
                  strokeWidth={dart.grip === 'micro' ? 1.1 : 1.9}
                />
              );
            })
          )}
          {/* Metallic cylindrical shading */}
          <path d={barrelPath} fill={`url(#${gradId})`} />
        </g>

        {/* Shaft */}
        <polygon
          points={`${xShaftStart},${centerY - 5.2} ${xShaftStart + shaftLen},${centerY - 3.6} ${xShaftStart + shaftLen},${centerY + 3.6} ${xShaftStart},${centerY + 5.2}`}
          fill={dart.shaftColor}
          stroke="#171614"
          strokeWidth="0.6"
        />
        <line
          x1={xShaftStart}
          y1={centerY - 2.4}
          x2={xShaftStart + shaftLen}
          y2={centerY - 1.6}
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />

        {/* Flight (top & bottom symmetrical fins) */}
        <path
          d={`M ${xFlightStart} ${centerY} L ${xFlightStart + 18} ${centerY - flightH} L ${xFlightStart + flightW - 10} ${centerY - flightH * 0.92} L ${xFlightStart + flightW} ${centerY - 11} L ${xFlightStart + flightW} ${centerY} Z`}
          fill={dart.flightColor}
          stroke="#171614"
          strokeWidth="0.75"
        />
        <path
          d={`M ${xFlightStart} ${centerY} L ${xFlightStart + 18} ${centerY + flightH} L ${xFlightStart + flightW - 10} ${centerY + flightH * 0.92} L ${xFlightStart + flightW} ${centerY + 11} L ${xFlightStart + flightW} ${centerY} Z`}
          fill={dart.flightColor}
          stroke="#171614"
          strokeWidth="0.75"
        />
        {/* Secondary color flight accent */}
        {dart.flightSecondaryColor && (
          <>
            <path
              d={`M ${xFlightStart + 18} ${centerY - flightH * 0.52} L ${xFlightStart + flightW - 16} ${centerY - flightH * 0.85} L ${xFlightStart + flightW - 6} ${centerY - 12} L ${xFlightStart + 26} ${centerY - 8} Z`}
              fill={dart.flightSecondaryColor}
              fillOpacity="0.92"
            />
            <path
              d={`M ${xFlightStart + 18} ${centerY + flightH * 0.52} L ${xFlightStart + flightW - 16} ${centerY + flightH * 0.85} L ${xFlightStart + flightW - 6} ${centerY + 12} L ${xFlightStart + 26} ${centerY + 8} Z`}
              fill={dart.flightSecondaryColor}
              fillOpacity="0.92"
            />
          </>
        )}
        {/* Flight center spine highlight */}
        <line
          x1={xFlightStart + 4}
          y1={centerY}
          x2={xFlightStart + flightW}
          y2={centerY}
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />

        {/* Caliper Dimension Annotations */}
        {showDimensions && !compact && (
          <g className="font-mono" fill="#57534C" fontSize="10.5">
            {/* Barrel length dimension line */}
            <line
              x1={xBarrelStart}
              y1={centerY + 38}
              x2={xBarrelStart + barrelLen}
              y2={centerY + 38}
              stroke="#6E6A61"
              strokeWidth="0.9"
            />
            <line x1={xBarrelStart} y1={centerY + halfH + 6} x2={xBarrelStart} y2={centerY + 43} stroke="#9E9789" strokeWidth="0.7" />
            <line x1={xBarrelStart + barrelLen} y1={centerY + halfH + 6} x2={xBarrelStart + barrelLen} y2={centerY + 43} stroke="#9E9789" strokeWidth="0.7" />
            <text
              x={xBarrelStart + barrelLen / 2}
              y={centerY + 54}
              textAnchor="middle"
              fill="#171614"
              fontWeight="500"
            >
              {dart.lengthMm.toFixed(1)} × {dart.diameterMm.toFixed(2)} mm
            </text>

            {/* Point label positioned cleanly below left, never colliding with barrel tungsten label */}
            <text
              x={xPointStart + pointLen / 2}
              y={centerY + 26}
              textAnchor="middle"
              fontSize="9.5"
              fill="#6E6A61"
            >
              Punta
            </text>
            {/* Barrel tungsten label centered above */}
            <text
              x={xBarrelStart + barrelLen / 2}
              y={centerY - 30}
              textAnchor="middle"
              fontSize="10"
              fill="#154734"
              fontWeight="600"
            >
              {dart.tungstenPct}% Tungsteno · {dart.weightGrams} g
            </text>
            {/* Shaft & Flight label */}
            <text
              x={xFlightStart + flightW / 2}
              y={centerY + 54}
              textAnchor="middle"
              fontSize="9.5"
              fill="#6E6A61"
            >
              Aletta
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const DartDiagram = React.memo(DartDiagramInner);
DartDiagram.displayName = 'DartDiagram';
