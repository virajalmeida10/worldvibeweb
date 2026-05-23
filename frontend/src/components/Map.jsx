import { useState, useCallback, useMemo, useRef } from 'react';
import MapGL, { Layer, Source, NavigationControl } from 'react-map-gl';
import vibesData from '../data/vibes.json';
import { VIBE_COLORS } from '../constants/vibes';
import CountryCard from './CountryCard';

// Token is set globally in main.jsx via mapboxgl.accessToken

const STATE_BORDER_COUNTRIES = new Set(['US', 'IN', 'BR', 'AU', 'CA']);

const SMALL_COUNTRIES = new Set([
  'MT', 'LU', 'SG', 'MV', 'MC', 'SM', 'LI', 'VA',
  'BH', 'QA', 'KW', 'TT', 'BB', 'LC', 'DM', 'GD',
  'MU', 'CV', 'CY', 'FJ', 'VU',
]);

const WORLDVIEW_FILTER = [
  'any',
  ['==', ['get', 'worldview'], 'US'],
  ['==', ['get', 'worldview'], 'all'],
];

export default function WorldMap() {
  const mapRef = useRef(null);
  const [hoveredISO, setHoveredISO] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [cursor, setCursor] = useState('auto');
  const [mapLoaded, setMapLoaded] = useState(false);

  const vibesLookup = useMemo(
    () => Object.fromEntries(vibesData.map((d) => [d.country_iso, d])),
    []
  );

  const fillColorExpr = useMemo(() => {
    const expr = ['match', ['get', 'iso_3166_1']];
    vibesData.forEach(({ country_iso, vibe }) => {
      expr.push(country_iso, VIBE_COLORS[vibe] ?? VIBE_COLORS.Uncertain);
    });
    expr.push('#1e2340'); // dark navy for countries with no data
    return expr;
  }, []);

  const fillOpacityExpr = useMemo(() => {
    if (!hoveredISO) return 0.75;
    return [
      'case',
      ['==', ['get', 'iso_3166_1'], hoveredISO],
      0.96,
      0.52,
    ];
  }, [hoveredISO]);

  const onMouseMove = useCallback(
    (e) => {
      const features = e.features;
      if (!features?.length) {
        setHoveredISO(null);
        setTooltip(null);
        setCursor('auto');
        return;
      }
      const feature = features[0];
      const iso = feature.properties?.iso_3166_1;
      const name = feature.properties?.name_en || feature.properties?.name || iso;
      if (!iso) return;

      const vibeData = vibesLookup[iso];
      setHoveredISO(iso);
      setCursor('pointer');
      setTooltip({
        clientX: e.originalEvent?.clientX ?? 0,
        clientY: e.originalEvent?.clientY ?? 0,
        iso,
        name,
        vibe: vibeData?.vibe ?? null,
        confidence: vibeData?.confidence ?? null,
        isSmall: SMALL_COUNTRIES.has(iso),
      });
    },
    [vibesLookup]
  );

  const onMouseLeave = useCallback(() => {
    setHoveredISO(null);
    setTooltip(null);
    setCursor('auto');
  }, []);

  const onMapClick = useCallback(
    (e) => {
      const features = e.features;
      if (!features?.length) { setSelectedCountry(null); return; }
      const feature = features[0];
      const iso = feature.properties?.iso_3166_1;
      const name = feature.properties?.name_en || feature.properties?.name || iso;

      if (iso && vibesLookup[iso]) {
        setSelectedCountry({ ...vibesLookup[iso], country_name: name });
      } else if (iso) {
        setSelectedCountry({ country_iso: iso, country_name: name, vibe: null, confidence: null, narrative: null, source_count: 0, date: null });
      } else {
        setSelectedCountry(null);
      }
    },
    [vibesLookup]
  );

  const showStateBorders = mapLoaded && hoveredISO && STATE_BORDER_COUNTRIES.has(hoveredISO);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <MapGL
        ref={mapRef}
        initialViewState={{ longitude: 10, latitude: 20, zoom: 1.6 }}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        cursor={cursor}
        interactiveLayerIds={['country-fills']}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onClick={onMapClick}
        onLoad={() => setMapLoaded(true)}
        minZoom={1}
        maxZoom={10}
      >
        <NavigationControl position="bottom-right" showCompass={false} />

        <Source
          id="countries"
          type="vector"
          url="mapbox://mapbox.country-boundaries-v1"
          promoteId={{ country_boundaries: 'iso_3166_1' }}
        >
          <Layer
            id="country-fills"
            type="fill"
            source-layer="country_boundaries"
            filter={WORLDVIEW_FILTER}
            paint={{
              'fill-color': fillColorExpr,
              'fill-opacity': fillOpacityExpr,
            }}
          />
          <Layer
            id="country-borders"
            type="line"
            source-layer="country_boundaries"
            filter={WORLDVIEW_FILTER}
            paint={{
              'line-color': 'rgba(255,255,255,0.10)',
              'line-width': 0.7,
            }}
          />
        </Source>

        {showStateBorders && (
          <Layer
            id="state-borders"
            type="line"
            source="composite"
            source-layer="admin"
            filter={['all', ['==', ['get', 'admin_level'], 1]]}
            paint={{
              'line-color': 'rgba(255, 255, 255, 0.25)',
              'line-width': 0.75,
              'line-dasharray': [3, 2],
            }}
          />
        )}
      </MapGL>

      {tooltip && <Tooltip tooltip={tooltip} />}

      {selectedCountry && (
        <CountryCard data={selectedCountry} onClose={() => setSelectedCountry(null)} />
      )}
    </div>
  );
}

/* ─── Tooltip ───────────────────────────────────────────────────────────── */

function Tooltip({ tooltip }) {
  const { clientX, clientY, name, vibe, confidence, isSmall } = tooltip;
  const color = vibe ? VIBE_COLORS[vibe] : '#8892A4';
  const left = clientX + 16;
  const top = clientY - 10;

  if (isSmall) {
    return (
      <div className="fixed z-50 pointer-events-none" style={{ left: `${left}px`, top: `${top - 36}px` }}>
        <div
          className="flex flex-col gap-1.5 px-4 py-3 rounded-xl"
          style={{
            background: 'rgba(8, 10, 28, 0.97)',
            border: `2px solid ${color}`,
            minWidth: '190px',
            boxShadow: `0 0 24px ${color}35, 0 8px 32px rgba(0,0,0,0.7)`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse flex-shrink-0"
              style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
            />
            <span className="text-sm font-semibold text-white">{name}</span>
            <span className="text-white/35 text-[10px] ml-auto uppercase tracking-wide">micro</span>
          </div>
          {vibe ? (
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: `${color}20`, color, border: `1px solid ${color}50` }}
              >
                {vibe}
              </span>
              {confidence != null && (
                <span className="text-xs text-white/40">{Math.round(confidence * 100)}% confidence</span>
              )}
            </div>
          ) : (
            <span className="text-xs text-white/35 italic">No vibe data yet</span>
          )}
        </div>
        <div
          className="absolute left-4 -bottom-2 w-0 h-0"
          style={{
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: `8px solid ${color}`,
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="fixed z-50 pointer-events-none px-3 py-2 rounded-xl text-sm"
      style={{
        left: `${left}px`,
        top: `${top}px`,
        transform: 'translateY(-50%)',
        background: 'rgba(8, 10, 28, 0.92)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.65)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
        <span className="font-medium text-white">{name}</span>
        {vibe ? (
          <span
            className="text-xs px-1.5 py-0.5 rounded-full font-medium"
            style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}
          >
            {vibe}
          </span>
        ) : (
          <span className="text-xs text-white/35 italic">No data</span>
        )}
      </div>
    </div>
  );
}
