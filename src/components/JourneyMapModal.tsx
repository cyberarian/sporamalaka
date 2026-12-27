import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, GeoJsonProperties, Geometry, LineString } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  JOURNEY_PHASE_META,
  JourneyPhase,
  JourneyStop,
  REGION_VIEWS,
  TAN_MALAKA_JOURNEY,
} from '../data/tanMalakaJourney';
import type { ArchivePlate, StrainCluster } from '../data/reformasiArchive';
import { STRAIN_CLUSTERS } from '../data/reformasiArchive';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedClusterField } from '../i18n/translations';
import { getLocalizedPlate } from '../i18n/plateLocalization';
import { NativeDialog } from './NativeDialog';
import { PlateVisual } from './ProceduralPlateArtwork';

interface JourneyMapModalProps {
  open: boolean;
  clusters: StrainCluster[];
  plates: ArchivePlate[];
  onClose: () => void;
  onSelectPlate: (plate: ArchivePlate) => void;
  onSelectCluster: (clusterId: string) => void;
}

const SVG_W = 960;
const SVG_H = 540;
const BASE_CENTER: [number, number] = REGION_VIEWS.world.center;
const BASE_SCALE = REGION_VIEWS.world.scale;
const MIN_SCALE = 0.75;
const MAX_SCALE = 12;

const ARCHIVAL_EASE = [0.16, 1, 0.3, 1] as const;
const CAMERA_EASE = [0.22, 1, 0.36, 1] as const;
const TIGHT_SPRING = { type: 'spring' as const, stiffness: 460, damping: 36, mass: 0.8 };

const PHASE_KEYS: JourneyPhase[] = [
  'formation',
  'labor',
  'exile',
  'occupation',
  'revolution',
  'legacy',
];

type RegionPresetId = keyof typeof REGION_VIEWS;

const DEFAULT_CLUSTER_MAP = new Map(STRAIN_CLUSTERS.map((c) => [c.id, c]));

// ISO 3166-1 numeric codes for countries/territories along Tan Malaka's life & exile route
const ROUTE_COUNTRY_IDS = new Set([
  '360', // Indonesia
  '528', // Netherlands
  '276', // Germany
  '643', // Russia
  '156', // China (Canton, Amoy, Shanghai, Hong Kong)
  '608', // Philippines
  '764', // Thailand (Siam)
  '458', // Malaysia (Penang / Malaya)
  '702', // Singapore (may be absent in 110m, covered by marker)
]);

function formatCoord(lat: number, lng: number): string {
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}°${ns}, ${Math.abs(lng).toFixed(2)}°${ew}`;
}

export const JourneyMapModal: React.FC<JourneyMapModalProps> = ({
  open,
  clusters,
  plates,
  onClose,
  onSelectPlate,
  onSelectCluster,
}) => {
  const { locale, t } = useLanguage();
  const [regionPreset, setRegionPreset] = useState<RegionPresetId>('world');
  const [phaseFilter, setPhaseFilter] = useState<JourneyPhase | 'all'>('all');
  const [selectedStopId, setSelectedStopId] = useState<string>(TAN_MALAKA_JOURNEY[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hoveredStopId, setHoveredStopId] = useState<string | null>(null);

  // Motion-driven GPU camera values (zero React re-renders during pan/zoom/fly-to)
  const camX = useMotionValue(0);
  const camY = useMotionValue(0);
  const camScale = useMotionValue(1);
  const cameraGroupRef = useRef<SVGGElement | null>(null);

  // Sync MotionValues directly to native SVG transform attributes (avoids CSS fill-box origin bugs)
  useEffect(() => {
    const applyCamera = () => {
      const x = camX.get();
      const y = camY.get();
      const s = Math.max(0.01, camScale.get());
      if (cameraGroupRef.current) {
        cameraGroupRef.current.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
      }
      if (svgRef.current) {
        const inv = `scale(${1 / s})`;
        const nodes = svgRef.current.querySelectorAll<SVGGElement>('g[data-inv-scale="true"]');
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].setAttribute('transform', inv);
        }
      }
    };
    applyCamera();
    const unsubX = camX.on('change', applyCamera);
    const unsubY = camY.on('change', applyCamera);
    const unsubS = camScale.on('change', applyCamera);
    return () => {
      unsubX();
      unsubY();
      unsubS();
    };
  }, [camX, camY, camScale, open]);

  // Smooth chronological progress bar value
  const progressRaw = useMotionValue(0);
  const progressScaleX = useSpring(progressRaw, { stiffness: 320, damping: 32, restDelta: 0.001 });

  const animControlsRef = useRef<Array<{ stop: () => void }>>([]);
  const stopRowRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startMidX: number;
    startMidY: number;
    startScale: number;
    startCamX: number;
    startCamY: number;
  }>({
    active: false,
    startDist: 0,
    startMidX: 0,
    startMidY: 0,
    startScale: 1,
    startCamX: 0,
    startCamY: 0,
  });
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 });
  const svgRef = useRef<SVGSVGElement | null>(null);

  const defaultPlateMap = useMemo(() => new Map(plates.map((p) => [p.id, p])), [plates]);

  // Single fixed Natural Earth projection computed once; camera presets smoothly fly over it
  const baseProjection = useMemo(() => {
    return geoNaturalEarth1()
      .center(BASE_CENTER)
      .scale(BASE_SCALE)
      .translate([SVG_W / 2, SVG_H / 2]);
  }, []);

  const basePathGenerator = useMemo(() => geoPath(baseProjection), [baseProjection]);

  const countriesGeo = useMemo<FeatureCollection<Geometry, GeoJsonProperties>>(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<GeoJsonProperties>;
    }>;
    return feature(topo, topo.objects.countries);
  }, []);

  const countryPaths = useMemo(() => {
    return countriesGeo.features
      .map((feat, idx) => {
        const d = basePathGenerator(feat);
        if (!d) return null;
        const idStr = String(feat.id ?? '').padStart(3, '0');
        return {
          key: feat.id ?? idx,
          d,
          onRoute: ROUTE_COUNTRY_IDS.has(idStr),
        };
      })
      .filter((item): item is { key: string | number; d: string; onRoute: boolean } => item !== null);
  }, [countriesGeo, basePathGenerator]);

  const graticulePath = useMemo(() => basePathGenerator(geoGraticule10()), [basePathGenerator]);

  // Precompute projected stop coordinates once
  const projectedStops = useMemo(() => {
    return TAN_MALAKA_JOURNEY.map((stop) => {
      const pt = baseProjection([stop.lng, stop.lat]) ?? [SVG_W / 2, SVG_H / 2];
      return { stop, x: pt[0], y: pt[1] };
    });
  }, [baseProjection]);

  const stopCoordMap = useMemo(() => {
    return new Map(projectedStops.map((item) => [item.stop.id, { x: item.x, y: item.y }]));
  }, [projectedStops]);

  // Precompute great-circle route arc paths once
  const baseRouteArcs = useMemo(() => {
    const segs: Array<{
      id: string;
      index: number;
      from: JourneyStop;
      to: JourneyStop;
      d: string;
    }> = [];
    for (let i = 0; i < TAN_MALAKA_JOURNEY.length - 1; i++) {
      const from = TAN_MALAKA_JOURNEY[i];
      const to = TAN_MALAKA_JOURNEY[i + 1];
      const line: LineString = {
        type: 'LineString',
        coordinates: [
          [from.lng, from.lat],
          [to.lng, to.lat],
        ],
      };
      const d = basePathGenerator(line);
      if (d) {
        segs.push({ id: `${from.id}-${to.id}`, index: i, from, to, d });
      }
    }
    return segs;
  }, [basePathGenerator]);

  const getPresetCamera = useCallback(
    (presetId: RegionPresetId) => {
      if (presetId === 'world') return { x: 0, y: 0, scale: 1 };
      const preset = REGION_VIEWS[presetId];
      const targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, preset.scale / BASE_SCALE));
      const pt = baseProjection(preset.center) ?? [SVG_W / 2, SVG_H / 2];
      return {
        x: SVG_W / 2 - pt[0] * targetScale,
        y: SVG_H / 2 - pt[1] * targetScale,
        scale: targetScale,
      };
    },
    [baseProjection]
  );

  const stopCameraAnimation = useCallback(() => {
    animControlsRef.current.forEach((ctrl) => ctrl.stop());
    animControlsRef.current = [];
  }, []);

  const flyToCamera = useCallback(
    (target: { x: number; y: number; scale: number }, duration = 0.72) => {
      stopCameraAnimation();
      const transition = { duration, ease: CAMERA_EASE };
      animControlsRef.current = [
        animate(camX, target.x, transition),
        animate(camY, target.y, transition),
        animate(camScale, target.scale, transition),
      ];
    },
    [camX, camY, camScale, stopCameraAnimation]
  );

  const filteredStops = useMemo(() => {
    if (phaseFilter === 'all') return TAN_MALAKA_JOURNEY;
    return TAN_MALAKA_JOURNEY.filter((s) => s.phase === phaseFilter);
  }, [phaseFilter]);

  const selectedStop: JourneyStop = useMemo(() => {
    const found = filteredStops.find((s) => s.id === selectedStopId);
    return found ?? filteredStops[0] ?? TAN_MALAKA_JOURNEY[0];
  }, [filteredStops, selectedStopId]);

  const selectedOrderIndex = useMemo(() => {
    return TAN_MALAKA_JOURNEY.findIndex((s) => s.id === selectedStop.id);
  }, [selectedStop.id]);

  // Keep chronological progress bar spring synced with active stop
  useEffect(() => {
    const maxIdx = Math.max(1, TAN_MALAKA_JOURNEY.length - 1);
    const ratio = Math.max(0, Math.min(1, selectedOrderIndex / maxIdx));
    progressRaw.set(ratio);
  }, [selectedOrderIndex, progressRaw]);

  // Clean up playback & camera animations on close or unmount
  useEffect(() => {
    if (!open) {
      setIsPlaying(false);
      stopCameraAnimation();
    } else {
      const target = getPresetCamera(regionPreset);
      camX.set(target.x);
      camY.set(target.y);
      camScale.set(target.scale);
    }
    return () => stopCameraAnimation();
    // Intentionally sync camera snap strictly when modal open toggles
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Keep selected stop inside filtered list when switching phases
  useEffect(() => {
    if (!filteredStops.some((s) => s.id === selectedStopId) && filteredStops.length > 0) {
      setSelectedStopId(filteredStops[0].id);
    }
  }, [filteredStops, selectedStopId]);

  // Chronological playback timer
  useEffect(() => {
    if (!open || !isPlaying) return;
    const list = filteredStops.length > 0 ? filteredStops : TAN_MALAKA_JOURNEY;
    const timer = window.setInterval(() => {
      setSelectedStopId((prev) => {
        const idx = list.findIndex((s) => s.id === prev);
        const nextIdx = (idx + 1) % list.length;
        return list[nextIdx].id;
      });
    }, 2100);
    return () => window.clearInterval(timer);
  }, [open, isPlaying, filteredStops]);

  // Gently pan zoomed camera if the selected stop falls near or outside the viewport edge
  useEffect(() => {
    if (!open) return;
    const pt = stopCoordMap.get(selectedStop.id);
    if (!pt) return;
    const s = camScale.get();
    if (s <= 1.15) return;
    const screenX = camX.get() + pt.x * s;
    const screenY = camY.get() + pt.y * s;
    const padX = SVG_W * 0.14;
    const padY = SVG_H * 0.16;
    if (screenX < padX || screenX > SVG_W - padX || screenY < padY || screenY > SVG_H - padY) {
      flyToCamera(
        {
          x: SVG_W / 2 - pt.x * s,
          y: SVG_H / 2 - pt.y * s,
          scale: s,
        },
        0.65
      );
    }
  }, [open, selectedStop.id, stopCoordMap, camX, camY, camScale, flyToCamera]);

  // Keep active row visible in the right chronological index during playback or stepping
  useEffect(() => {
    if (!open) return;
    const rowEl = stopRowRefs.current.get(selectedStop.id);
    if (rowEl && typeof rowEl.scrollIntoView === 'function') {
      rowEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [open, selectedStop.id]);

  const linkedPlates = useMemo(() => {
    const tokens = selectedStop.cityTokens.map((tok) => tok.toLowerCase());
    const direct = plates.filter((p) => {
      const hay = `${p.city} ${p.title} ${p.description}`.toLowerCase();
      return tokens.some((tok) => hay.includes(tok));
    });
    if (direct.length > 0) return direct;
    return plates.filter((p) => p.clusterId === selectedStop.clusterId).slice(0, 6);
  }, [plates, selectedStop]);

  const linkedCluster = useMemo(() => {
    return clusters.find((c) => c.id === selectedStop.clusterId) ?? null;
  }, [clusters, selectedStop.clusterId]);

  const linkedClusterLocalized = linkedCluster
    ? getLocalizedClusterField(
        linkedCluster,
        DEFAULT_CLUSTER_MAP.get(linkedCluster.id),
        locale
      )
    : null;

  const handleSelectPreset = (preset: RegionPresetId) => {
    setRegionPreset(preset);
    flyToCamera(getPresetCamera(preset), 0.72);
  };

  const handleResetView = () => {
    flyToCamera(getPresetCamera(regionPreset), 0.55);
  };

  const zoomAroundPoint = (factor: number, anchorX: number, anchorY: number, animateZoom: boolean) => {
    const currentScale = camScale.get();
    const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, currentScale * factor));
    if (Math.abs(nextScale - currentScale) < 0.001) return;
    const worldX = (anchorX - camX.get()) / currentScale;
    const worldY = (anchorY - camY.get()) / currentScale;
    const nextX = anchorX - worldX * nextScale;
    const nextY = anchorY - worldY * nextScale;
    if (animateZoom) {
      flyToCamera({ x: nextX, y: nextY, scale: nextScale }, 0.34);
    } else {
      stopCameraAnimation();
      camX.set(nextX);
      camY.set(nextY);
      camScale.set(nextScale);
    }
  };

  const beginPinchIfReady = () => {
    if (!svgRef.current || activePointersRef.current.size < 2) return;
    const pts = Array.from(activePointersRef.current.values());
    const p1 = pts[0];
    const p2 = pts[1];
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = rect.width > 0 ? SVG_W / rect.width : 1;
    const scaleY = rect.height > 0 ? SVG_H / rect.height : 1;
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const midX = ((p1.x + p2.x) / 2 - rect.left) * scaleX;
    const midY = ((p1.y + p2.y) / 2 - rect.top) * scaleY;
    dragRef.current.active = false;
    pinchRef.current = {
      active: true,
      startDist: Math.max(10, dist),
      startMidX: midX,
      startMidY: midY,
      startScale: camScale.get(),
      startCamX: camX.get(),
      startCamY: camY.get(),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('g[data-stop-marker="true"]') && activePointersRef.current.size === 0) {
      return;
    }
    stopCameraAnimation();
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors
    }

    if (activePointersRef.current.size === 2) {
      beginPinchIfReady();
      return;
    }

    if (activePointersRef.current.size === 1) {
      pinchRef.current.active = false;
      dragRef.current = {
        active: true,
        moved: false,
        startX: e.clientX,
        startY: e.clientY,
        originX: camX.get(),
        originY: camY.get(),
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (pinchRef.current.active && activePointersRef.current.size >= 2) {
      const pts = Array.from(activePointersRef.current.values());
      const p1 = pts[0];
      const p2 = pts[1];
      const rect = svgRef.current.getBoundingClientRect();
      const scaleX = rect.width > 0 ? SVG_W / rect.width : 1;
      const scaleY = rect.height > 0 ? SVG_H / rect.height : 1;
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const midX = ((p1.x + p2.x) / 2 - rect.left) * scaleX;
      const midY = ((p1.y + p2.y) / 2 - rect.top) * scaleY;
      const { startDist, startMidX, startMidY, startScale, startCamX, startCamY } = pinchRef.current;
      const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, startScale * (dist / startDist)));
      const worldX = (startMidX - startCamX) / startScale;
      const worldY = (startMidY - startCamY) / startScale;
      camScale.set(nextScale);
      camX.set(midX - worldX * nextScale);
      camY.set(midY - worldY * nextScale);
      return;
    }

    if (!dragRef.current.active) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = rect.width > 0 ? SVG_W / rect.width : 1;
    const scaleY = rect.height > 0 ? SVG_H / rect.height : 1;
    const dx = (e.clientX - dragRef.current.startX) * scaleX;
    const dy = (e.clientY - dragRef.current.startY) * scaleY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragRef.current.moved = true;
    camX.set(dragRef.current.originX + dx);
    camY.set(dragRef.current.originY + dy);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointersRef.current.delete(e.pointerId);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }

    if (activePointersRef.current.size < 2) {
      pinchRef.current.active = false;
    }

    if (activePointersRef.current.size === 1) {
      const remaining = Array.from(activePointersRef.current.values())[0];
      dragRef.current = {
        active: true,
        moved: true,
        startX: remaining.x,
        startY: remaining.y,
        originX: camX.get(),
        originY: camY.get(),
      };
    } else if (activePointersRef.current.size === 0) {
      dragRef.current.active = false;
    }
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const anchorX = rect.width > 0 ? ((e.clientX - rect.left) / rect.width) * SVG_W : SVG_W / 2;
    const anchorY = rect.height > 0 ? ((e.clientY - rect.top) / rect.height) * SVG_H : SVG_H / 2;
    const factor = e.deltaY < 0 ? 1.18 : 0.85;
    zoomAroundPoint(factor, anchorX, anchorY, false);
  };

  const handleDoubleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('g[data-stop-marker="true"]')) return;
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const anchorX = rect.width > 0 ? ((e.clientX - rect.left) / rect.width) * SVG_W : SVG_W / 2;
    const anchorY = rect.height > 0 ? ((e.clientY - rect.top) / rect.height) * SVG_H : SVG_H / 2;
    zoomAroundPoint(1.8, anchorX, anchorY, true);
  };

  const handlePrevStop = () => {
    setIsPlaying(false);
    const list = filteredStops.length > 0 ? filteredStops : TAN_MALAKA_JOURNEY;
    const idx = list.findIndex((s) => s.id === selectedStop.id);
    const nextIdx = (idx - 1 + list.length) % list.length;
    setSelectedStopId(list[nextIdx].id);
  };

  const handleNextStop = () => {
    setIsPlaying(false);
    const list = filteredStops.length > 0 ? filteredStops : TAN_MALAKA_JOURNEY;
    const idx = list.findIndex((s) => s.id === selectedStop.id);
    const nextIdx = (idx + 1) % list.length;
    setSelectedStopId(list[nextIdx].id);
  };

  const activePhaseMeta = JOURNEY_PHASE_META[selectedStop.phase];
  const activeCoord = stopCoordMap.get(selectedStop.id);

  return (
    <NativeDialog open={open} onClose={onClose} ariaLabel={t.map.ariaLabel}>
      <MotionConfig reducedMotion="user">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.32, ease: ARCHIVAL_EASE }}
          className="w-full max-w-[1380px] max-h-[94dvh] sm:max-h-[92dvh] bg-[#0a0a0f] border border-white/15 flex flex-col overflow-hidden"
        >
          {/* Top Header */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.04, ease: ARCHIVAL_EASE }}
            className="px-4 sm:px-6 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 shrink-0 bg-[#08080c]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <motion.span
                  initial={{ rotate: -45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: ARCHIVAL_EASE }}
                  className="inline-flex shrink-0"
                >
                  <Compass className="w-4 h-4 text-[#dc2626]" aria-hidden="true" />
                </motion.span>
                <h2 className="font-display text-xl sm:text-3xl font-bold tracking-wide text-[#f2f0eb] truncate">
                  {t.map.title}
                </h2>
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-[#9b98a1] tabular-nums truncate">
                {t.map.subtitle(TAN_MALAKA_JOURNEY.length, plates.length)}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden md:inline-block font-mono text-[10px] tracking-wider uppercase text-[#8f8c96] border border-white/12 px-2 py-1">
                {t.map.offlineBadge}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label={t.map.closeAria}
                className="w-10 h-10 flex items-center justify-center border border-white/15 text-[#d4d1c8] hover:text-white hover:border-[#dc2626] transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>

          {/* Filter & Region Preset Toolbar (swipeable strips on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.08, ease: ARCHIVAL_EASE }}
            className="px-3 sm:px-6 py-2 border-b border-white/10 bg-[#0c0c12] flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-between gap-2 shrink-0"
          >
            {/* Region Presets with sliding layoutId indicator */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap pb-0.5 sm:pb-0 max-w-full">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1] mr-1 shrink-0">
                {t.map.regionLabel}
              </span>
              {(Object.keys(REGION_VIEWS) as RegionPresetId[]).map((key) => {
                const preset = REGION_VIEWS[key];
                const active = regionPreset === key;
                return (
                  <motion.button
                    key={key}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={active}
                    onClick={() => handleSelectPreset(key)}
                    className={`relative min-h-[40px] sm:min-h-[36px] px-2.5 py-1 font-mono text-[11px] border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#dc2626] text-white'
                        : 'bg-[#12121a] border-white/12 text-[#d4d1c8] hover:text-white hover:border-white/30'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="map-region-active"
                        transition={TIGHT_SPRING}
                        className="absolute inset-0 bg-[#dc2626] z-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {locale === 'id' ? preset.labelId : preset.labelEn}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Phase Filters with sliding layoutId indicator */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap pb-0.5 sm:pb-0 max-w-full">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1] mr-1 shrink-0">
                {t.map.phaseLabel}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                aria-pressed={phaseFilter === 'all'}
                onClick={() => setPhaseFilter('all')}
                className={`relative min-h-[40px] sm:min-h-[36px] px-2.5 py-1 font-mono text-[11px] border transition-colors whitespace-nowrap shrink-0 ${
                  phaseFilter === 'all'
                    ? 'border-[#f2f0eb] text-[#09090b] font-semibold'
                    : 'bg-[#12121a] border-white/12 text-[#d4d1c8] hover:text-white hover:border-white/30'
                }`}
              >
                {phaseFilter === 'all' && (
                  <motion.span
                    layoutId="map-phase-active"
                    transition={TIGHT_SPRING}
                    className="absolute inset-0 bg-[#f2f0eb] z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{t.map.allPhases}</span>
              </motion.button>
              {PHASE_KEYS.map((phaseKey) => {
                const meta = JOURNEY_PHASE_META[phaseKey];
                const active = phaseFilter === phaseKey;
                return (
                  <motion.button
                    key={phaseKey}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={active}
                    onClick={() => setPhaseFilter(phaseKey)}
                    className={`relative min-h-[40px] sm:min-h-[36px] px-2.5 py-1 font-mono text-[11px] border flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-white/55 text-white'
                        : 'bg-[#12121a] border-white/12 text-[#b5b2aa] hover:text-white hover:border-white/30'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="map-phase-active"
                        transition={TIGHT_SPRING}
                        className="absolute inset-0 bg-[#1e1e28] z-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="relative z-10 w-2 h-2 inline-block shrink-0"
                      style={{ backgroundColor: meta.color }}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">
                      {locale === 'id' ? meta.labelId : meta.labelEn}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Main Body: Map Canvas + Inspector */}
          <div className="flex-1 min-h-0 grid grid-cols-1 grid-rows-[minmax(235px,44dvh)_minmax(0,1fr)] lg:grid-rows-1 lg:grid-cols-12 overflow-hidden">
            {/* Left: Offline Natural Earth SVG Cartography */}
            <div className="lg:col-span-8 flex flex-col min-h-0 bg-[#060609] border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex-1 min-h-0 relative select-none"
              >
                <svg
                  ref={svgRef}
                  viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                  className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
                  role="img"
                  aria-label={t.map.ariaLabel}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onWheel={handleWheel}
                  onDoubleClick={handleDoubleClick}
                >
                  {/* Ocean background */}
                  <rect x="0" y="0" width={SVG_W} height={SVG_H} fill="#060609" />

                  {/* Motion-driven SVG map viewport group */}
                  <g ref={cameraGroupRef} transform="translate(0 0) scale(1)">
                    {/* Graticule grid */}
                    {graticulePath && (
                      <path
                        d={graticulePath}
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="0.6"
                        vectorEffect="non-scaling-stroke"
                      />
                    )}

                    {/* Landmass polygons */}
                    <g>
                      {countryPaths.map((country) => (
                        <path
                          key={country.key}
                          d={country.d}
                          fill={country.onRoute ? '#1f1c22' : '#13131b'}
                          stroke={
                            country.onRoute
                              ? 'rgba(242,240,235,0.22)'
                              : 'rgba(255,255,255,0.08)'
                          }
                          strokeWidth={country.onRoute ? 0.75 : 0.45}
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}
                    </g>

                    {/* Base dashed great-circle route network (draws gently on open) */}
                    <g>
                      {baseRouteArcs.map((seg) => {
                        const inPhase =
                          phaseFilter === 'all' ||
                          seg.from.phase === phaseFilter ||
                          seg.to.phase === phaseFilter;
                        return (
                          <motion.path
                            key={`base-${seg.id}`}
                            d={seg.d}
                            fill="none"
                            stroke={inPhase ? 'rgba(242,240,235,0.24)' : 'rgba(255,255,255,0.08)'}
                            strokeWidth="1"
                            strokeDasharray="4 4"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: inPhase ? 1 : 0.35 }}
                            transition={{
                              pathLength: {
                                duration: 0.7,
                                delay: 0.14 + seg.index * 0.025,
                                ease: CAMERA_EASE,
                              },
                              opacity: { duration: 0.3 },
                            }}
                          />
                        );
                      })}
                    </g>

                    {/* Animated visited vermilion chronological route arcs */}
                    <g>
                      {baseRouteArcs.map((seg) => {
                        const isVisited = seg.index < selectedOrderIndex;
                        if (!isVisited) return null;
                        const isLatestLeg = seg.index === selectedOrderIndex - 1;
                        const inPhase =
                          phaseFilter === 'all' ||
                          seg.from.phase === phaseFilter ||
                          seg.to.phase === phaseFilter;
                        return (
                          <motion.path
                            key={`visited-${seg.id}`}
                            d={seg.d}
                            fill="none"
                            stroke="#dc2626"
                            strokeWidth={isLatestLeg ? 2.4 : 1.7}
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            initial={{ pathLength: isLatestLeg ? 0 : 1, opacity: 0.4 }}
                            animate={{ pathLength: 1, opacity: inPhase ? 1 : 0.32 }}
                            transition={{
                              pathLength: {
                                duration: isLatestLeg ? 0.68 : 0.28,
                                ease: CAMERA_EASE,
                              },
                              opacity: { duration: 0.25 },
                            }}
                          />
                        );
                      })}
                    </g>

                    {/* Active stop pulsing radar beacon (counter-scaled for crisp constant size) */}
                    {activeCoord && (
                      <g
                        transform={`translate(${activeCoord.x}, ${activeCoord.y})`}
                        className="pointer-events-none"
                      >
                        <g data-inv-scale="true" transform={`scale(${1 / Math.max(0.01, camScale.get())})`}>
                          <motion.circle
                            key={`pulse-a-${selectedStop.id}`}
                            cx="0"
                            cy="0"
                            r="5"
                            fill="none"
                            stroke="#dc2626"
                            strokeWidth="1.25"
                            initial={{ r: 5, opacity: 0.85 }}
                            animate={{ r: 22, opacity: 0 }}
                            transition={{
                              duration: 2.1,
                              repeat: Infinity,
                              ease: 'easeOut',
                            }}
                          />
                          <motion.circle
                            key={`pulse-b-${selectedStop.id}`}
                            cx="0"
                            cy="0"
                            r="5"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth="1"
                            initial={{ r: 5, opacity: 0.65 }}
                            animate={{ r: 16, opacity: 0 }}
                            transition={{
                              duration: 2.1,
                              delay: 0.9,
                              repeat: Infinity,
                              ease: 'easeOut',
                            }}
                          />
                          <motion.circle
                            key={`halo-${selectedStop.id}`}
                            cx="0"
                            cy="0"
                            r="8.5"
                            fill="rgba(220,38,38,0.22)"
                            stroke="#f2f0eb"
                            strokeWidth="1"
                            initial={{ r: 12, opacity: 0 }}
                            animate={{ r: 8.5, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          />
                        </g>
                      </g>
                    )}

                    {/* Stop markers (counter-scaled for razor-sharp UI at any zoom) */}
                    <g>
                      {projectedStops.map(({ stop, x, y }, idx) => {
                        const isSelected = stop.id === selectedStop.id;
                        const isHovered = stop.id === hoveredStopId;
                        const isVisited = idx <= selectedOrderIndex;
                        const matchesPhase = phaseFilter === 'all' || stop.phase === phaseFilter;
                        const phaseColor = JOURNEY_PHASE_META[stop.phase].color;
                        const showLabel =
                          isSelected ||
                          isHovered ||
                          regionPreset === 'nusantara' ||
                          (regionPreset === 'asia' && stop.region !== 'europe') ||
                          stop.id === 'suliki-1897' ||
                          stop.id === 'haarlem-1913' ||
                          stop.id === 'moscow-1922' ||
                          stop.id === 'canton-1923' ||
                          stop.id === 'manila-1925' ||
                          stop.id === 'shanghai-1931' ||
                          stop.id === 'kediri-1949';

                        return (
                          <g
                            key={stop.id}
                            data-stop-marker="true"
                            role="button"
                            tabIndex={0}
                            aria-label={`${stop.order}. ${stop.city} (${stop.dateLabel})`}
                            aria-pressed={isSelected}
                            transform={`translate(${x}, ${y})`}
                            className="cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-[#dc2626]"
                            onMouseEnter={() => setHoveredStopId(stop.id)}
                            onMouseLeave={() =>
                              setHoveredStopId((cur) => (cur === stop.id ? null : cur))
                            }
                            onFocus={() => setHoveredStopId(stop.id)}
                            onBlur={() =>
                              setHoveredStopId((cur) => (cur === stop.id ? null : cur))
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setIsPlaying(false);
                                setSelectedStopId(stop.id);
                              }
                            }}
                            onClick={() => {
                              setIsPlaying(false);
                              setSelectedStopId(stop.id);
                            }}
                          >
                            <g
                              data-inv-scale="true"
                              transform={`scale(${1 / Math.max(0.01, camScale.get())})`}
                            >
                              <motion.g
                                animate={{ opacity: matchesPhase ? 1 : 0.22 }}
                                transition={{ duration: 0.25 }}
                              >
                              <title>
                                {stop.order}. {stop.city} ({stop.dateLabel})
                              </title>
                              {/* Generous invisible hit area */}
                              <circle r="13" fill="transparent" />
                              {/* Hover ring */}
                              <AnimatePresence>
                                {isHovered && !isSelected && (
                                  <motion.circle
                                    cx="0"
                                    cy="0"
                                    r="4"
                                    fill="rgba(242,240,235,0.12)"
                                    stroke="rgba(242,240,235,0.75)"
                                    strokeWidth="0.9"
                                    initial={{ r: 4, opacity: 0 }}
                                    animate={{ r: 8.5, opacity: 1 }}
                                    exit={{ r: 4, opacity: 0 }}
                                    transition={{ duration: 0.16, ease: ARCHIVAL_EASE }}
                                  />
                                )}
                              </AnimatePresence>
                              {/* Core marker */}
                              <motion.circle
                                cx="0"
                                cy="0"
                                r={isSelected ? 4.9 : isHovered ? 4.4 : isVisited ? 3.8 : 2.9}
                                initial={{ scale: 0, r: 2.9 }}
                                animate={{
                                  scale: 1,
                                  r: isSelected ? 4.9 : isHovered ? 4.4 : isVisited ? 3.8 : 2.9,
                                  fill: isSelected
                                    ? '#dc2626'
                                    : isVisited
                                      ? phaseColor
                                      : '#3a3a46',
                                  stroke: isSelected ? '#f2f0eb' : '#060609',
                                  strokeWidth: isSelected ? 1.4 : 0.9,
                                }}
                                transition={{
                                  scale: {
                                    delay: 0.1 + idx * 0.018,
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 26,
                                  },
                                  r: { type: 'spring', stiffness: 420, damping: 28 },
                                  fill: { duration: 0.2 },
                                }}
                              />
                              {/* Stop label */}
                              <AnimatePresence>
                                {showLabel && (
                                  <motion.text
                                    key={`label-${stop.id}`}
                                    x={isSelected ? 11 : 8}
                                    y={isSelected ? -9 : 3}
                                    fill={
                                      isSelected
                                        ? '#f2f0eb'
                                        : isHovered
                                          ? '#ffffff'
                                          : 'rgba(242,240,235,0.74)'
                                    }
                                    fontSize={isSelected ? 11.5 : 9.2}
                                    fontFamily="IBM Plex Mono, monospace"
                                    fontWeight={isSelected ? 600 : 400}
                                    className="pointer-events-none"
                                    style={{
                                      paintOrder: 'stroke',
                                      stroke: '#060609',
                                      strokeWidth: 3.2,
                                      strokeLinejoin: 'round',
                                    }}
                                    initial={{ opacity: 0, y: 3 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -2 }}
                                    transition={{ duration: 0.2, ease: ARCHIVAL_EASE }}
                                  >
                                    {stop.order}. {stop.city}
                                  </motion.text>
                                )}
                              </AnimatePresence>
                              </motion.g>
                            </g>
                          </g>
                        );
                      })}
                    </g>
                  </g>
                </svg>

                {/* Floating Zoom Controls */}
                <motion.div
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: 0.2, ease: ARCHIVAL_EASE }}
                  className="absolute top-3 right-3 flex flex-col border border-white/15 bg-[#0b0b10]/95"
                >
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => zoomAroundPoint(1.45, SVG_W / 2, SVG_H / 2, true)}
                    aria-label={t.map.zoomIn}
                    className="w-10 h-10 flex items-center justify-center text-[#d4d1c8] hover:text-white hover:bg-white/5 border-b border-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => zoomAroundPoint(1 / 1.45, SVG_W / 2, SVG_H / 2, true)}
                    aria-label={t.map.zoomOut}
                    className="w-10 h-10 flex items-center justify-center text-[#d4d1c8] hover:text-white hover:bg-white/5 border-b border-white/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9, rotate: -35 }}
                    onClick={handleResetView}
                    aria-label={t.map.resetView}
                    title={t.map.resetView}
                    className="w-10 h-10 flex items-center justify-center text-[#d4d1c8] hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </motion.button>
                </motion.div>

                {/* Subtle map interaction hint */}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.28, ease: ARCHIVAL_EASE }}
                  className="hidden sm:block absolute bottom-2.5 left-3 pointer-events-none font-mono text-[10px] text-[#9b98a1] bg-[#060609]/85 px-2 py-0.5 border border-white/10"
                >
                  {t.map.dragHint}
                </motion.div>
              </motion.div>

              {/* Playback & Scrubber Bar with animated progress rail */}
              <div className="relative px-3 sm:px-4 py-2.5 border-t border-white/10 bg-[#0b0b10] flex items-center gap-2.5 shrink-0">
                <motion.div
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#dc2626] origin-left pointer-events-none"
                  style={{ scaleX: progressScaleX }}
                  aria-hidden="true"
                />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={handlePrevStop}
                  aria-label={t.map.prevStop}
                  className="w-10 h-10 flex items-center justify-center border border-white/15 bg-[#14141c] text-[#d4d1c8] hover:text-white hover:border-white/35 transition-colors shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-pressed={isPlaying}
                  aria-label={isPlaying ? t.map.pauseJourney : t.map.playJourney}
                  className={`min-h-[40px] min-w-[40px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 font-mono text-xs border transition-colors whitespace-nowrap shrink-0 ${
                    isPlaying
                      ? 'bg-[#dc2626] border-[#dc2626] text-white'
                      : 'bg-[#14141c] border-white/15 text-[#f2f0eb] hover:border-[#dc2626]'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isPlaying ? 'pause-icon' : 'play-icon'}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                  <span className="hidden sm:inline">
                    {isPlaying ? t.map.pauseJourney : t.map.playJourney}
                  </span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={handleNextStop}
                  aria-label={t.map.nextStop}
                  className="w-10 h-10 flex items-center justify-center border border-white/15 bg-[#14141c] text-[#d4d1c8] hover:text-white hover:border-white/35 transition-colors shrink-0"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>

                <div className="flex-1 min-w-[120px] flex flex-col gap-0.5 pl-1">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#b5b2aa] tabular-nums overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={selectedStop.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: ARCHIVAL_EASE }}
                        className="truncate"
                      >
                        {selectedStop.dateLabel} · {selectedStop.city}
                      </motion.span>
                    </AnimatePresence>
                    <span className="shrink-0 ml-2">
                      {t.map.stopProgress(selectedStop.order, TAN_MALAKA_JOURNEY.length)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={TAN_MALAKA_JOURNEY.length - 1}
                    step={1}
                    value={selectedOrderIndex < 0 ? 0 : selectedOrderIndex}
                    onChange={(e) => {
                      setIsPlaying(false);
                      const next = TAN_MALAKA_JOURNEY[Number(e.target.value)];
                      if (next) {
                        if (phaseFilter !== 'all' && next.phase !== phaseFilter) {
                          setPhaseFilter('all');
                        }
                        setSelectedStopId(next.id);
                      }
                    }}
                    aria-label={t.map.stopsListHeading}
                    className="archival-range w-full block"
                  />
                </div>
              </div>
            </div>

            {/* Right: Stop Narrative, Linked Plates & Chronological Index */}
            <div className="lg:col-span-4 flex flex-col min-h-0 overflow-y-auto archival-scroll bg-[#0c0c11]">
              {/* Selected Stop Detail (smooth AnimatePresence crossfade) */}
              <div className="p-4 sm:p-5 border-b border-white/10 sm:min-h-[260px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedStop.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: ARCHIVAL_EASE }}
                    className="space-y-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="flex items-center gap-1.5 text-[#f2f0eb] tabular-nums">
                        <span
                          className="w-2 h-2 inline-block shrink-0"
                          style={{ backgroundColor: activePhaseMeta.color }}
                          aria-hidden="true"
                        />
                        <span>
                          {locale === 'id' ? activePhaseMeta.labelId : activePhaseMeta.labelEn}
                        </span>
                      </span>
                      <span className="text-[#f87171] tabular-nums">{selectedStop.dateLabel}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#f2f0eb]">
                        {locale === 'id' ? selectedStop.titleId : selectedStop.titleEn}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#d4d1c8]">
                        {selectedStop.order}. {selectedStop.city}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#c4c1b8]">
                      {locale === 'id' ? selectedStop.summaryId : selectedStop.summaryEn}
                    </p>

                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-2 border-t border-white/10 font-mono text-[11px]">
                      <div>
                        <dt className="text-[#8f8c96]">{t.map.countryLabel}</dt>
                        <dd className="text-[#e7e4dc] mt-0.5">{selectedStop.country}</dd>
                      </div>
                      {selectedStop.alias && (
                        <div>
                          <dt className="text-[#8f8c96]">{t.map.aliasLabel}</dt>
                          <dd className="text-[#f87171] mt-0.5">{selectedStop.alias}</dd>
                        </div>
                      )}
                      {selectedStop.historicalName && (
                        <div className="col-span-2">
                          <dt className="text-[#8f8c96]">{t.map.historicalNameLabel}</dt>
                          <dd className="text-[#d4d1c8] mt-0.5">{selectedStop.historicalName}</dd>
                        </div>
                      )}
                      <div className="col-span-2">
                        <dt className="text-[#8f8c96]">{t.map.coordinatesLabel}</dt>
                        <dd className="text-[#b5b2aa] tabular-nums mt-0.5">
                          {formatCoord(selectedStop.lat, selectedStop.lng)}
                        </dd>
                      </div>
                    </dl>

                    {linkedCluster && (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          onSelectCluster(linkedCluster.id);
                          onClose();
                        }}
                        className="w-full min-h-[40px] px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-medium bg-[#f2f0eb] text-[#09090b] hover:bg-white transition-colors"
                      >
                        <span className="truncate">
                          {t.map.jumpToCluster}: {linkedClusterLocalized?.archiveLabel}
                        </span>
                        <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </motion.button>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Linked Archive Plates (staggered entrance per stop) */}
              <div className="p-4 sm:p-5 border-b border-white/10 space-y-3">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#9b98a1]">
                  {t.map.linkedPlatesHeading(linkedPlates.length)}
                </h4>
                {linkedPlates.length === 0 ? (
                  <p className="text-xs text-[#8f8c96]">{t.map.noLinkedPlates}</p>
                ) : (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedStop.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="grid grid-cols-2 gap-2.5"
                    >
                      {linkedPlates.slice(0, 6).map((plate, idx) => {
                        const loc = getLocalizedPlate(plate, defaultPlateMap.get(plate.id), locale);
                        return (
                          <motion.button
                            key={plate.id}
                            type="button"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.24,
                              delay: Math.min(idx * 0.04, 0.2),
                              ease: ARCHIVAL_EASE,
                            }}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onSelectPlate(plate)}
                            className="group text-left border border-white/12 bg-[#12121a] hover:border-[#dc2626] transition-colors overflow-hidden flex flex-col"
                          >
                            <div className="w-full aspect-[4/3] bg-[#070709] overflow-hidden">
                              <PlateVisual plate={plate} />
                            </div>
                            <div className="p-2 min-w-0">
                              <div className="font-mono text-[10px] sm:text-[11px] text-[#f87171] tabular-nums truncate">
                                {plate.catalogCode}
                                {plate.year ? ` · ${plate.year}` : ''}
                              </div>
                              <div className="text-[11px] font-medium text-[#e7e4dc] group-hover:text-white line-clamp-2 mt-0.5 leading-snug">
                                {loc.title}
                              </div>
                            </div>
                          </motion.button>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              {/* Chronological Route List with sliding active row highlight */}
              <div className="p-4 sm:p-5 space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#9b98a1] mb-2">
                  {t.map.stopsListHeading} ({filteredStops.length})
                </h4>
                <ol className="space-y-1">
                  {filteredStops.map((stop) => {
                    const active = stop.id === selectedStop.id;
                    const meta = JOURNEY_PHASE_META[stop.phase];
                    return (
                      <li
                        key={stop.id}
                        ref={(el) => {
                          if (el) {
                            stopRowRefs.current.set(stop.id, el);
                          } else {
                            stopRowRefs.current.delete(stop.id);
                          }
                        }}
                      >
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.99 }}
                          onClick={() => {
                            setIsPlaying(false);
                            setSelectedStopId(stop.id);
                          }}
                          className={`relative w-full min-h-[40px] px-2.5 py-2 flex items-center justify-between gap-2 text-left border transition-colors ${
                            active
                              ? 'border-[#dc2626] text-white'
                              : 'bg-[#101016] border-white/8 text-[#c4c1b8] hover:text-white hover:border-white/25'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="map-active-stop-bg"
                              transition={TIGHT_SPRING}
                              className="absolute inset-0 bg-[#1a1416] z-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10 flex items-center gap-2 min-w-0">
                            <span
                              className="w-2 h-2 shrink-0"
                              style={{ backgroundColor: meta.color }}
                              aria-hidden="true"
                            />
                            <span className="font-mono text-[11px] text-[#9b98a1] tabular-nums shrink-0">
                              {String(stop.order).padStart(2, '0')}
                            </span>
                            <span className="text-xs truncate">{stop.city}</span>
                          </span>
                          <span className="relative z-10 font-mono text-[11px] text-[#8f8c96] tabular-nums shrink-0">
                            {stop.dateLabel}
                          </span>
                        </motion.button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </motion.div>
      </MotionConfig>
    </NativeDialog>
  );
};
