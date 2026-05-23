import { useState } from 'react';
import { VIBE_COLORS, VIBE_DESCRIPTIONS } from '../constants/vibes';

const VIBES = Object.keys(VIBE_COLORS);

export default function VibeLegend() {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(null);

  return (
    <div className="absolute bottom-10 left-3 z-20 select-none" style={{ maxWidth: '224px' }}>
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(8, 10, 26, 0.82)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(16px)',
          boxShadow: '0 4px 28px rgba(0,0,0,0.55)',
        }}
      >
        {/* Toggle header */}
        <button
          className="w-full flex items-center justify-between px-3.5 py-2.5 transition-colors"
          style={{ color: 'rgba(255,255,255,0.60)' }}
          onClick={() => setExpanded((v) => !v)}
        >
          <div className="flex items-center gap-2">
            {/* Mini color preview dots */}
            <div className="flex gap-0.5">
              {['#2DC653', '#00B4D8', '#E94560', '#E9C46A'].map((c) => (
                <span key={c} className="w-2 h-2 rounded-full" style={{ backgroundColor: c, opacity: 0.9 }} />
              ))}
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
              Vibe Legend
            </span>
          </div>
          <svg
            width="12" height="12" viewBox="0 0 12 12" fill="none"
            className="flex-shrink-0 transition-transform duration-200"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
          >
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Collapsed — color swatches */}
        {!expanded && (
          <div className="flex flex-wrap gap-1 px-3.5 pb-3 pt-0.5">
            {VIBES.map((vibe) => (
              <div
                key={vibe}
                className="w-5 h-5 rounded-md transition-transform hover:scale-110 cursor-default"
                style={{ backgroundColor: VIBE_COLORS[vibe], opacity: 0.88 }}
                title={vibe}
              />
            ))}
          </div>
        )}

        {/* Expanded — full list */}
        {expanded && (
          <div className="px-2 pb-2 pt-0.5 space-y-px">
            {VIBES.map((vibe) => (
              <div
                key={vibe}
                className="flex items-start gap-2.5 px-2.5 py-2 rounded-xl cursor-default transition-colors"
                style={{ background: hovered === vibe ? `${VIBE_COLORS[vibe]}14` : 'transparent' }}
                onMouseEnter={() => setHovered(vibe)}
                onMouseLeave={() => setHovered(null)}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: VIBE_COLORS[vibe],
                    boxShadow: hovered === vibe ? `0 0 8px ${VIBE_COLORS[vibe]}` : 'none',
                  }}
                />
                <div className="min-w-0">
                  <p
                    className="text-xs font-semibold leading-tight"
                    style={{ color: hovered === vibe ? VIBE_COLORS[vibe] : 'rgba(255,255,255,0.78)' }}
                  >
                    {vibe}
                  </p>
                  {hovered === vibe && VIBE_DESCRIPTIONS[vibe] && (
                    <p className="text-[10px] text-white/40 leading-snug mt-0.5 line-clamp-2">
                      {VIBE_DESCRIPTIONS[vibe]}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
