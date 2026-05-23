import { useState } from 'react';
import WorldMap from './components/Map';
import VibeLegend from './components/VibeLegend';

export default function App() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div
      className="flex flex-col"
      style={{
        height: '100dvh',
        /* Deep-space gradient — dark navy shifting into midnight purple */
        background: 'linear-gradient(160deg, #07091a 0%, #0e0b28 45%, #080d1e 100%)',
      }}
    >
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header
        className="flex-shrink-0 flex items-center justify-between px-4 md:px-6 z-10"
        style={{
          height: '56px',
          background: 'rgba(7, 9, 26, 0.80)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(139, 92, 246, 0.12)',
          boxShadow: '0 1px 0 rgba(139,92,246,0.06), 0 4px 24px rgba(0,0,0,0.4)',
        }}
      >
        {/* Logo + Title */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #2DC653 0%, #00B4D8 60%, #8b5cf6 100%)',
              boxShadow: '0 0 14px rgba(45, 198, 83, 0.35)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="4.5" stroke="white" strokeWidth="1.4" />
              <circle cx="7" cy="7" r="1.8" fill="white" />
              <circle cx="7" cy="2.8" r="0.9" fill="white" opacity="0.55" />
              <circle cx="11.2" cy="7" r="0.9" fill="white" opacity="0.55" />
              <circle cx="7" cy="11.2" r="0.9" fill="white" opacity="0.55" />
              <circle cx="2.8" cy="7" r="0.9" fill="white" opacity="0.55" />
            </svg>
          </div>

          <h1
            className="text-sm font-bold tracking-tight"
            style={{
              background: 'linear-gradient(90deg, #ffffff 0%, #c4b5fd 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.01em',
            }}
          >
            World Vibe Web
          </h1>

          <span
            className="hidden sm:inline text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(45, 198, 83, 0.12)',
              color: '#2DC653',
              border: '1px solid rgba(45, 198, 83, 0.20)',
            }}
          >
            live
          </span>
        </div>

        {/* Right — date + info */}
        <div className="flex items-center gap-3">
          <span className="hidden md:block text-xs tabular-nums" style={{ color: 'rgba(255,255,255,0.25)' }}>
            {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>

          <div className="relative flex items-center">
            <button
              className="flex items-center gap-1.5 transition-colors group"
              onClick={() => setShowInfo((v) => !v)}
              aria-label="What is this?"
            >
              <span
                className="hidden sm:inline text-xs font-medium transition-colors"
                style={{ color: showInfo ? '#a78bfa' : 'rgba(255,255,255,0.40)' }}
              >
                What's going on?
              </span>
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all"
                style={{
                  border: `1.5px solid ${showInfo ? '#8b5cf6' : 'rgba(255,255,255,0.18)'}`,
                  color: showInfo ? '#a78bfa' : 'rgba(255,255,255,0.35)',
                  background: showInfo ? 'rgba(139,92,246,0.12)' : 'transparent',
                }}
              >
                i
              </span>
            </button>

            {showInfo && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowInfo(false)} />
                <div
                  className="absolute right-0 top-8 z-50 rounded-2xl p-4 w-72"
                  style={{
                    background: 'rgba(10, 10, 30, 0.97)',
                    border: '1px solid rgba(139, 92, 246, 0.18)',
                    boxShadow: '0 8px 40px rgba(0,0,0,0.7), 0 0 0 1px rgba(139,92,246,0.06)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: 'linear-gradient(135deg, #2DC653, #00B4D8)',
                        boxShadow: '0 0 12px rgba(45,198,83,0.35)',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="4.5" stroke="white" strokeWidth="1.4" />
                        <circle cx="7" cy="7" r="1.8" fill="white" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm mb-1.5">World Vibe Web</p>
                      <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                        Shows the emotional pulse of every country — updated daily,
                        powered by AI reading real global news. Each color represents
                        a different emotional vibe.
                      </p>
                      <p className="text-xs mt-2 font-medium" style={{ color: '#a78bfa' }}>
                        Click any country for the full story. Hover to peek.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Map area ──────────────────────────────────────────────────────── */}
      <main
        className="relative overflow-hidden"
        style={{ height: 'calc(100dvh - 56px)' }}
      >
        <WorldMap />
        <VibeLegend />
      </main>
    </div>
  );
}
