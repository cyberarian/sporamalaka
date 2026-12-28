import React from 'react';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Globe,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { LayoutMode, RenderStyle } from '../data/reformasiArchive';
import { useLanguage } from '../i18n/LanguageContext';

interface BottomDockProps {
  layoutMode: LayoutMode;
  onChangeLayoutMode: (mode: LayoutMode) => void;
  renderStyle: RenderStyle;
  onChangeRenderStyle: (style: RenderStyle) => void;
  showLabels: boolean;
  onToggleLabels: () => void;
  onOpenMap: () => void;
  onResetCamera: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

const LAYOUT_IDS: LayoutMode[] = ['archive', 'machine', 'timeline'];
const RENDER_STYLE_IDS: RenderStyle[] = ['spatial', 'particles'];

export const BottomDock: React.FC<BottomDockProps> = ({
  layoutMode,
  onChangeLayoutMode,
  renderStyle,
  onChangeRenderStyle,
  showLabels,
  onToggleLabels,
  onOpenMap,
  onResetCamera,
  collapsed,
  onToggleCollapsed,
}) => {
  const { t } = useLanguage();

  const handleLayoutTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = LAYOUT_IDS.indexOf(layoutMode);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onChangeLayoutMode(LAYOUT_IDS[(idx + 1) % LAYOUT_IDS.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onChangeLayoutMode(LAYOUT_IDS[(idx - 1 + LAYOUT_IDS.length) % LAYOUT_IDS.length]);
    }
  };

  return (
    <div
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-4 left-1/2 z-20 -translate-x-1/2 w-[96vw] sm:w-fit sm:max-w-[96vw] pointer-events-none flex flex-col items-center"
      role="region"
      aria-label={t.dock.regionAria}
    >
      {/* Collapse / Expand Tab (Cinema / Zen Mode) */}
      <button
        type="button"
        onClick={onToggleCollapsed}
        aria-expanded={!collapsed}
        aria-controls="spora-control-dock"
        className="pointer-events-auto min-h-[40px] flex items-center gap-1.5 px-4 py-2 text-xs font-mono tracking-wide text-[#d4d1c8] hover:text-white bg-[#0d0d12]/95 border border-b-0 border-white/15 transition-colors whitespace-nowrap shrink-0"
        title={t.dock.toggleControlsTitle}
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.dock.showControls}</span>
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.dock.hideControls}</span>
          </>
        )}
      </button>

      {/* Main Primary Navigation Dock */}
      <div
        id="spora-control-dock"
        inert={collapsed ? true : undefined}
        className={`pointer-events-auto w-full max-h-[68dvh] overflow-y-auto archival-scroll bg-[#0c0c11]/96 border border-white/15 transition-[opacity,transform] duration-200 ease-out ${
          collapsed ? 'hidden' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="px-3 py-2.5 sm:px-3.5 sm:py-2.5 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-3">
          {/* Primary Navigation: Taxonomy (Archive, Machine, Timeline), Labels, Reset, Map */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5 min-w-0 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] sm:text-xs font-mono text-[#9b98a1] whitespace-nowrap shrink-0">
                {t.dock.taxonomy}
              </span>
              <div
                className="flex items-center bg-[#14141c] p-0.5 border border-white/12 overflow-x-auto no-scrollbar max-w-full min-w-0"
                role="tablist"
                aria-label={t.dock.layoutModeAria}
                onKeyDown={handleLayoutTabKeyDown}
              >
                {LAYOUT_IDS.map((id) => {
                  const active = layoutMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      tabIndex={active ? 0 : -1}
                      aria-selected={active}
                      onClick={() => onChangeLayoutMode(id)}
                      className={`min-h-[40px] px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#dc2626] text-white'
                          : 'text-[#d4d1c8] hover:text-white'
                      }`}
                    >
                      {t.dock.layouts[id]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 sm:flex sm:items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleLabels}
                aria-pressed={showLabels}
                className="min-h-[40px] flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-[#d4d1c8] hover:text-white bg-[#14141c] border border-white/12 hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
                title={t.dock.toggleLabelsTitle}
              >
                {showLabels ? (
                  <Eye className="w-3.5 h-3.5 text-[#f87171]" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 text-[#9b98a1]" aria-hidden="true" />
                )}
                <span>{t.dock.labels}</span>
              </button>

              <button
                type="button"
                onClick={onResetCamera}
                className="min-h-[40px] flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-[#d4d1c8] hover:text-white bg-[#14141c] border border-white/12 hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
                title={t.dock.resetTitle}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.dock.reset}</span>
              </button>

              <button
                type="button"
                onClick={onOpenMap}
                className="min-h-[40px] flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-[#f2f0eb] hover:text-white bg-[#1a1315] border border-[#dc2626]/55 hover:border-[#dc2626] transition-colors whitespace-nowrap shrink-0"
                title={t.dock.mapTitle}
              >
                <Compass className="w-3.5 h-3.5 text-[#f87171]" aria-hidden="true" />
                <span>{t.dock.map}</span>
              </button>
            </div>
          </div>

          {/* View Modes: Spheres, Particles */}
          <div className="flex items-center gap-2 min-w-0 shrink-0 pt-2 border-t border-white/10 lg:pt-0 lg:border-t-0 lg:pl-3 lg:border-l lg:border-white/12">
            <span className="text-[11px] sm:text-xs font-mono text-[#9b98a1] whitespace-nowrap shrink-0">
              {t.dock.renderStyleLabel}
            </span>
            <div
              className="flex items-center bg-[#14141c] p-0.5 border border-white/12 overflow-x-auto no-scrollbar max-w-full min-w-0"
              role="group"
              aria-label={t.dock.renderStyleAria}
            >
              {RENDER_STYLE_IDS.map((styleId) => {
                const active = renderStyle === styleId;
                return (
                  <button
                    key={styleId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeRenderStyle(styleId)}
                    className={`min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#dc2626] text-white'
                        : 'text-[#d4d1c8] hover:text-white'
                    }`}
                  >
                    {styleId === 'spatial' ? (
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{t.dock.renderStyles[styleId]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
