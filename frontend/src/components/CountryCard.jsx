import { useEffect, useState } from 'react';
import { VIBE_COLORS, VIBE_DESCRIPTIONS } from '../constants/vibes';

export default function CountryCard({ data, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 270);
  };

  if (!data) return null;

  const vibeColor = data.vibe ? VIBE_COLORS[data.vibe] : '#8892A4';
  const vibeDesc = data.vibe ? VIBE_DESCRIPTIONS[data.vibe] : null;
  const confidencePct = data.confidence != null ? Math.round(data.confidence * 100) : null;

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className="fixed inset-0 z-30 md:hidden"
        style={{
          background: visible ? 'rgba(0,0,0,0.50)' : 'rgba(0,0,0,0)',
          backdropFilter: visible ? 'blur(2px)' : 'none',
          transition: 'all 0.27s ease',
        }}
        onClick={handleClose}
      />

      {/* Panel */}
      <div
        className="fixed z-40 flex flex-col
          bottom-0 left-0 right-0 max-h-[72vh]
          md:bottom-auto md:top-0 md:left-auto md:right-0 md:h-full md:max-h-full md:w-[360px]"
        style={{
          background: 'rgba(8, 10, 26, 0.97)',
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
          boxShadow: '-12px 0 56px rgba(0,0,0,0.7)',
          borderRadius: '16px 16px 0 0',
          transform: visible ? 'translateX(0)' : 'translateX(105%)',
          transition: 'transform 0.27s cubic-bezier(0.22, 0.61, 0.36, 1)',
        }}
      >
        {/* Mobile drag handle */}
        <div className="flex justify-center pt-3 pb-1 md:hidden">
          <div className="w-10 h-1 rounded-full bg-white/15" />
        </div>

        {/* Header */}
        <div
          className="flex items-start justify-between px-5 pt-5 pb-4 md:pt-6"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="flex-1 min-w-0 mr-3">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/35">
                {data.date ?? 'Today'}
              </span>
              <span className="text-white/15">·</span>
              <span className="text-[10px] font-mono text-white/25 uppercase">{data.country_iso}</span>
            </div>
            <h2 className="text-xl font-bold text-white leading-tight truncate">
              {data.country_name ?? data.country_iso}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-colors text-white/35 hover:text-white hover:bg-white/08"
            style={{ '--tw-bg-opacity': 1 }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M11 3L3 11M3 3l8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {data.vibe ? (
            <>
              {/* Vibe block */}
              <div
                className="rounded-2xl p-4"
                style={{
                  background: `linear-gradient(135deg, ${vibeColor}14 0%, ${vibeColor}08 100%)`,
                  border: `1px solid ${vibeColor}25`,
                }}
              >
                <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest mb-3">
                  Today's Vibe
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{
                      background: `${vibeColor}18`,
                      border: `2px solid ${vibeColor}55`,
                      boxShadow: `0 0 20px ${vibeColor}30`,
                    }}
                  >
                    <div
                      className="w-5 h-5 rounded-full"
                      style={{ backgroundColor: vibeColor, boxShadow: `0 0 12px ${vibeColor}` }}
                    />
                  </div>
                  <div>
                    <p className="text-2xl font-bold leading-none tracking-tight" style={{ color: vibeColor }}>
                      {data.vibe}
                    </p>
                    {vibeDesc && (
                      <p className="text-xs mt-1 leading-relaxed text-white/45">{vibeDesc}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Confidence bar */}
              {confidencePct != null && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest">
                      AI Confidence
                    </p>
                    <span className="text-sm font-bold tabular-nums" style={{ color: vibeColor }}>
                      {confidencePct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${confidencePct}%`,
                        background: `linear-gradient(90deg, ${vibeColor}80, ${vibeColor})`,
                        boxShadow: `0 0 8px ${vibeColor}70`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Narrative */}
              {data.narrative && (
                <div>
                  <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest mb-2">
                    What's Happening
                  </p>
                  <p className="text-sm leading-relaxed text-white/75">{data.narrative}</p>
                </div>
              )}

              {/* Source count */}
              {data.source_count > 0 && (
                <div
                  className="flex items-center gap-2 pt-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-white/25 flex-shrink-0">
                    <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M6.5 4v3l1.5 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                  <span className="text-xs text-white/35">
                    Based on{' '}
                    <span className="text-white/55 font-semibold">{data.source_count} sources</span>{' '}
                    analysed today
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(136,146,164,0.10)', border: '1px solid rgba(136,146,164,0.18)' }}
              >
                <div className="w-5 h-5 rounded-full bg-white/20" />
              </div>
              <div>
                <p className="font-semibold text-white/50 text-sm">No Vibe Data Yet</p>
                <p className="text-xs text-white/30 mt-1 leading-relaxed max-w-[200px]">
                  This country hasn't been analysed yet. Coverage expands daily.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-3.5 flex items-center gap-2"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#2DC653' }} />
          <span className="text-[11px] text-white/25">Updated daily · Powered by AI reasoning</span>
        </div>
      </div>
    </>
  );
}
