import React, { useState } from 'react';
import { Radio } from 'lucide-react';

const REGION_COORDS = {
  prefrontal: { x: 205, y: 175 },
  language: { x: 295, y: 185 },
  auditory: { x: 325, y: 255 },
  occipital: { x: 472, y: 215 },
  cerebellum: { x: 425, y: 315 },
  hippocampus: { x: 322, y: 248 },
  basalGanglia: { x: 292, y: 188 },
};

const CALLOUTS = [
  {
    id: 'prefrontal',
    label: 'FRONTAL / PREFRONTAL',
    side: 'left',
    anchor: { x: 185, y: 145 },
    labelPos: { x: 112, y: 145 },
  },
  {
    id: 'auditory',
    label: 'TEMPORAL / AUDITORY',
    side: 'left',
    anchor: { x: 270, y: 265 },
    labelPos: { x: 112, y: 265 },
  },
  {
    id: 'language',
    label: 'LANGUAGE BRIDGE',
    side: 'right',
    anchor: { x: 345, y: 118 },
    labelPos: { x: 505, y: 118 },
  },
  {
    id: 'occipital',
    label: 'OCCIPITAL / VISION',
    side: 'right',
    anchor: { x: 478, y: 215 },
    labelPos: { x: 505, y: 215 },
  },
  {
    id: 'cerebellum',
    label: 'CEREBELLUM & MOTOR',
    side: 'right',
    anchor: { x: 438, y: 318 },
    labelPos: { x: 505, y: 318 },
  },
];

export default function BrainAtlas({
  viewMode,
  selectedRegion,
  onSelectRegion,
  isAwakening,
  activeScenario,
  awakenStep,
}) {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const isCrossSection = viewMode === 'cross-section';
  const currentStepObj =
    isAwakening && activeScenario ? activeScenario.steps[awakenStep] : null;
  const activeAwakenId = currentStepObj?.regionId || null;

  const getRegionStyle = (id, isSubcortical = false) => {
    const isSelected = selectedRegion === id;
    const isPulsing = activeAwakenId === id;
    const isHovered = hoveredRegion === id;

    if (isPulsing) {
      return {
        fill: 'rgba(238, 98, 0, 0.45)',
        stroke: '#FF9A00',
        strokeWidth: 2.6,
        filter: 'url(#athena-glow)',
      };
    }

    if (isSelected || isHovered) {
      return {
        fill: 'rgba(255, 154, 0, 0.30)',
        stroke: '#FF9A00',
        strokeWidth: 2.2,
        filter: 'url(#athena-glow)',
      };
    }

    return {
      fill: isSubcortical
        ? 'rgba(251, 161, 126, 0.28)'
        : 'rgba(251, 161, 126, 0.16)',
      stroke: isSubcortical
        ? 'rgba(255, 154, 0, 0.65)'
        : 'rgba(251, 161, 126, 0.45)',
      strokeWidth: isSubcortical ? 1.8 : 1.5,
    };
  };

  const buildScenarioPath = () => {
    if (!activeScenario || activeScenario.steps.length < 2) return '';
    const pts = activeScenario.steps
      .map((s) => REGION_COORDS[s.regionId])
      .filter(Boolean);
    if (pts.length < 2) return '';

    return pts.reduce((acc, pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = pts[idx - 1];
      const cx = (prev.x + pt.x) / 2;
      const cy = (prev.y + pt.y) / 2 - 18;
      return `${acc} Q ${cx} ${cy} ${pt.x} ${pt.y}`;
    }, '');
  };

  return (
    <div className="relative flex flex-col w-full rounded-2xl border border-[#FBA17E]/25 bg-[#473606]/25 backdrop-blur-sm p-4 sm:p-6 overflow-hidden">
      {/* Subtle radial ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 154, 0, 0.14), transparent 68%)',
        }}
      />

      {/* Live Signal Banner */}
      <div className="relative z-10 mb-3 min-h-[68px] flex items-center justify-between gap-3 rounded-xl border border-[#FBA17E]/25 bg-[#161104]/80 px-4 py-3">
        {isAwakening && activeScenario && currentStepObj ? (
          <div className="flex flex-col gap-1 w-full">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FF9A00]">
                <Radio className="w-4 h-4 text-[#EE6200] animate-pulse shrink-0" />
                <span>Prompt: &ldquo;{activeScenario.prompt}&rdquo;</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF9A00]/15 text-[#FF9A00] border border-[#FF9A00]/40 shrink-0">
                Step {awakenStep + 1} of {activeScenario.steps.length}
              </span>
            </div>
            <p className="text-xs text-[#FFF8F2]/85 leading-relaxed">
              <strong className="text-[#FBA17E]">{currentStepObj.label}:</strong>{' '}
              {currentStepObj.caption}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#FF9A00] animate-pulse" />
              <span className="text-xs uppercase tracking-[0.18em] text-[#FBA17E] font-semibold">
                {isCrossSection ? 'Sagittal Cross-Section' : 'Lateral Surface Cortex'}
              </span>
            </div>
            <span className="text-xs text-[#FBA17E]/75 hidden sm:inline">
              Click any region or press <strong className="text-[#FF9A00]">Awaken the Athenas</strong>
            </span>
          </div>
        )}
      </div>

      {/* Sculpted Anatomical 2D SVG Brain */}
      <div className="relative z-10 flex items-center justify-center">
        <svg
          viewBox="-45 0 735 420"
          className="w-full max-w-[700px] h-auto select-none"
          role="img"
          aria-label="Detailed Anatomical Lateral Brain Diagram"
        >
          <defs>
            <filter id="athena-glow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EE6200" />
              <stop offset="100%" stopColor="#FF9A00" />
            </linearGradient>
          </defs>

          {/* Tapered Brainstem & Spinal Cord */}
          <g className="pointer-events-none">
            <path
              d="M 332 292
                 C 332 320, 338 352, 346 388
                 L 378 388
                 C 372 354, 370 326, 374 298 Z"
              fill="#473606"
              fillOpacity="0.85"
              stroke="#161104"
              strokeWidth="2"
            />
            <path
              d="M 350 310 L 355 382 M 363 312 L 367 382"
              stroke="rgba(255, 248, 242, 0.2)"
              strokeWidth="1.2"
              fill="none"
            />
          </g>

          {/* Outer Cortex Group — dims in Cross-Section View */}
          <g
            className={`transition-opacity duration-500 ${
              isCrossSection ? 'opacity-25' : 'opacity-100'
            }`}
          >
            {/* Base Cranial Shadow Silhouette (flush with lobes) */}
            <path
              d="M 138 224
                 C 126 158, 170 86, 258 70
                 C 324 62, 392 74, 434 114
                 C 480 130, 522 170, 524 216
                 C 526 250, 502 278, 462 286
                 C 434 278, 412 282, 382 292
                 C 348 294, 296 298, 256 276
                 C 220 256, 166 244, 138 224 Z"
              fill="#473606"
              fillOpacity="0.45"
              stroke="#473606"
              strokeWidth="3"
            />

            {/* 1. Frontal / Prefrontal Lobe */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectRegion('prefrontal')}
              onMouseEnter={() => setHoveredRegion('prefrontal')}
              onMouseLeave={() => setHoveredRegion(null)}
            >
              <path
                d="M 138 224
                   C 126 158, 170 86, 258 70
                   C 272 108, 270 164, 256 218
                   C 214 242, 166 244, 138 224 Z"
                style={getRegionStyle('prefrontal')}
                className="transition-all duration-300"
              />
              {/* Dark Sulcus Creases */}
              <g stroke="#161104" strokeWidth="2.2" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 164 148 Q 198 134 226 154" />
                <path d="M 152 188 Q 192 176 232 194" />
                <path d="M 186 106 Q 222 98 244 124" />
                <path d="M 176 218 Q 208 210 238 222" />
              </g>
              {/* Glossy Ridge Highlights */}
              <g stroke="rgba(255, 248, 242, 0.25)" strokeWidth="1.6" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 168 142 Q 198 129 222 146" />
                <path d="M 158 182 Q 192 171 226 186" />
                <path d="M 192 100 Q 222 93 240 116" />
              </g>
            </g>

            {/* 2. Parietal / Language Bridge */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectRegion('language')}
              onMouseEnter={() => setHoveredRegion('language')}
              onMouseLeave={() => setHoveredRegion(null)}
            >
              <path
                d="M 260 72
                   C 324 62, 392 74, 434 114
                   C 424 152, 416 188, 416 218
                   C 372 226, 312 224, 256 212
                   C 270 162, 272 112, 260 72 Z"
                style={getRegionStyle('language')}
                className="transition-all duration-300"
              />
              <g stroke="#161104" strokeWidth="2.2" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 282 102 Q 318 126 352 106" />
                <path d="M 294 148 Q 334 170 376 146" />
                <path d="M 358 94 Q 392 118 418 104" />
                <path d="M 286 188 Q 332 198 382 184" />
              </g>
              <g stroke="rgba(255, 248, 242, 0.25)" strokeWidth="1.6" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 286 96 Q 318 119 348 100" />
                <path d="M 298 142 Q 334 163 372 140" />
                <path d="M 362 88 Q 392 111 414 98" />
              </g>
            </g>

            {/* 3. Temporal / Auditory Lobe */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectRegion('auditory')}
              onMouseEnter={() => setHoveredRegion('auditory')}
              onMouseLeave={() => setHoveredRegion(null)}
            >
              <path
                d="M 256 218
                   C 306 214, 368 216, 418 216
                   C 424 250, 398 286, 348 292
                   C 296 298, 248 282, 232 250
                   C 226 236, 238 224, 256 218 Z"
                style={getRegionStyle('auditory')}
                className="transition-all duration-300"
              />
              <g stroke="#161104" strokeWidth="2.2" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 272 242 Q 318 258 368 240" />
                <path d="M 282 268 Q 326 278 376 262" />
              </g>
              <g stroke="rgba(255, 248, 242, 0.25)" strokeWidth="1.6" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 276 236 Q 318 251 364 234" />
                <path d="M 286 262 Q 326 271 372 256" />
              </g>
            </g>

            {/* 4. Occipital Lobe */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectRegion('occipital')}
              onMouseEnter={() => setHoveredRegion('occipital')}
              onMouseLeave={() => setHoveredRegion(null)}
            >
              <path
                d="M 436 116
                   C 480 130, 522 170, 524 216
                   C 526 250, 502 278, 462 286
                   C 434 272, 418 246, 418 216
                   C 418 182, 426 148, 436 116 Z"
                style={getRegionStyle('occipital')}
                className="transition-all duration-300"
              />
              <g stroke="#161104" strokeWidth="2.2" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 444 156 Q 476 170 506 158" />
                <path d="M 438 196 Q 474 210 510 198" />
                <path d="M 446 238 Q 476 248 500 236" />
              </g>
              <g stroke="rgba(255, 248, 242, 0.25)" strokeWidth="1.6" strokeLinecap="round" fill="none" className="pointer-events-none">
                <path d="M 448 150 Q 476 163 502 152" />
                <path d="M 442 190 Q 474 203 506 192" />
              </g>
            </g>

            {/* 5. Striated Cerebellum */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectRegion('cerebellum')}
              onMouseEnter={() => setHoveredRegion('cerebellum')}
              onMouseLeave={() => setHoveredRegion(null)}
            >
              <path
                d="M 382 292
                   C 412 280, 456 284, 474 308
                   C 482 332, 458 358, 420 356
                   C 390 354, 372 328, 382 292 Z"
                style={getRegionStyle('cerebellum')}
                className="transition-all duration-300"
              />
              <g stroke="#161104" strokeWidth="1.4" fill="none" className="pointer-events-none">
                <path d="M 390 302 Q 426 296 462 304" />
                <path d="M 384 312 Q 426 306 468 314" />
                <path d="M 382 322 Q 426 316 468 324" />
                <path d="M 386 332 Q 426 326 462 334" />
                <path d="M 394 342 Q 426 338 450 344" />
              </g>
            </g>
          </g>

          {/* Cross-Section Subcortical Nodes (Basal Ganglia & Seahorse Hippocampus) */}
          {isCrossSection && (
            <g className="transition-opacity duration-300">
              <path
                d="M 262 188
                   C 266 166, 302 160, 322 178
                   C 332 188, 328 208, 308 212
                   C 286 216, 260 206, 262 188 Z"
                style={getRegionStyle('basalGanglia', true)}
                className="cursor-pointer transition-all duration-300"
                onClick={() => onSelectRegion('basalGanglia')}
                onMouseEnter={() => setHoveredRegion('basalGanglia')}
                onMouseLeave={() => setHoveredRegion(null)}
              />
              <path
                d="M 276 248
                   C 288 224, 330 222, 352 240
                   C 366 252, 362 274, 342 280
                   C 326 284, 312 274, 310 262
                   C 308 250, 290 258, 276 248 Z"
                style={getRegionStyle('hippocampus', true)}
                className="cursor-pointer transition-all duration-300"
                onClick={() => onSelectRegion('hippocampus')}
                onMouseEnter={() => setHoveredRegion('hippocampus')}
                onMouseLeave={() => setHoveredRegion(null)}
              />
            </g>
          )}

          {/* Animated Neural Pulse along Active Scenario Tracts */}
          {isAwakening && activeScenario && (
            <g className="pointer-events-none">
              <path
                d={buildScenarioPath()}
                fill="none"
                stroke="url(#pulse-grad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="animate-neural-dash"
                filter="url(#athena-glow)"
              />
              {activeAwakenId && REGION_COORDS[activeAwakenId] && (
                <circle
                  cx={REGION_COORDS[activeAwakenId].x}
                  cy={REGION_COORDS[activeAwakenId].y}
                  r="22"
                  fill="none"
                  stroke="#FF9A00"
                  strokeWidth="2.5"
                  className="animate-pulse-ring"
                />
              )}
            </g>
          )}

          {/* Clean Horizontal Callout Lines & Uppercase Margin Labels */}
          <g className="pointer-events-none">
            {CALLOUTS.map((c) => {
              const isHighlighted =
                selectedRegion === c.id ||
                hoveredRegion === c.id ||
                activeAwakenId === c.id;

              return (
                <g key={c.id}>
                  <line
                    x1={c.anchor.x}
                    y1={c.anchor.y}
                    x2={c.labelPos.x}
                    y2={c.labelPos.y}
                    stroke={isHighlighted ? '#FF9A00' : 'rgba(251, 161, 126, 0.45)'}
                    strokeWidth={isHighlighted ? 1.5 : 1}
                  />
                  <circle
                    cx={c.anchor.x}
                    cy={c.anchor.y}
                    r="3"
                    fill={isHighlighted ? '#FF9A00' : '#FBA17E'}
                  />
                  <text
                    x={c.side === 'left' ? c.labelPos.x - 6 : c.labelPos.x + 6}
                    y={c.labelPos.y + 3.5}
                    textAnchor={c.side === 'left' ? 'end' : 'start'}
                    className={`text-[9.5px] font-bold tracking-[0.12em] transition-colors ${
                      isHighlighted ? 'fill-[#FF9A00]' : 'fill-[#FBA17E]/85'
                    }`}
                  >
                    {c.label}
                  </text>
                </g>
              );
            })}

            {isCrossSection && (
              <>
                <text
                  x="292"
                  y="192"
                  textAnchor="middle"
                  className="fill-[#FF9A00] font-bold text-[10px] tracking-wider"
                >
                  BASAL GANGLIA
                </text>
                <text
                  x="324"
                  y="260"
                  textAnchor="middle"
                  className="fill-[#FF9A00] font-bold text-[10px] tracking-wider"
                >
                  HIPPOCAMPUS
                </text>
              </>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
}
