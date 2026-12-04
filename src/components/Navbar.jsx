import React from 'react';
import { Sparkles, Layers, Eye } from 'lucide-react';

export default function Navbar({
  viewMode,
  onChangeViewMode,
  onAwaken,
  isAwakening,
  onOpenModal,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#FBA17E]/25 bg-[#161104]/90 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo: Minimal geometric brain/owl icon in #FF9A00 */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-lg border border-[#FF9A00]/40 bg-[#473606]/70 flex items-center justify-center shadow-[0_0_15px_rgba(255,154,0,0.18)]">
            <svg
              viewBox="0 0 32 32"
              className="w-6 h-6 text-[#FF9A00]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {/* Geometric Owl-Brain Crest */}
              <path d="M16 5C10.5 5 6 9 6 14.5c0 4 2.5 7 5.5 8.5L16 27l4.5-4c3-1.5 5.5-4.5 5.5-8.5C26 9 21.5 5 16 5z" />
              <circle cx="12" cy="14" r="2" />
              <circle cx="20" cy="14" r="2" />
              <path d="M16 5v18" strokeOpacity="0.55" />
              <path d="M14.5 18.5L16 20l1.5-1.5" />
            </svg>
          </div>
          <div>
            <span className="font-classical text-lg sm:text-xl font-bold tracking-wider text-[#FFF8F2]">
              Metis<span className="text-[#FF9A00]">Mind</span>
            </span>
            <span className="hidden md:inline-block ml-2.5 text-[10px] uppercase tracking-[0.2em] text-[#FBA17E]/80 border-l border-[#FBA17E]/25 pl-2.5">
              NeuroAI Atlas
            </span>
          </div>
        </div>

        {/* Center: View Toggle Pill */}
        <div className="hidden sm:flex items-center p-1 rounded-full border border-[#FBA17E]/25 bg-[#473606]/50">
          <button
            type="button"
            onClick={() => onChangeViewMode('surface')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'surface'
                ? 'bg-[#FF9A00] text-[#161104] shadow-sm'
                : 'text-[#FBA17E] hover:text-[#FFF8F2]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Surface Cortex
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('cross-section')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'cross-section'
                ? 'bg-[#FF9A00] text-[#161104] shadow-sm'
                : 'text-[#FBA17E] hover:text-[#FFF8F2]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Cross-Section View
          </button>
        </div>

        {/* Right: Awaken CTA + About / Privacy */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={onAwaken}
            disabled={isAwakening}
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-[#FF9A00] hover:bg-[#EE6200] disabled:opacity-75 text-[#161104] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-[0_0_18px_rgba(255,154,0,0.3)] hover:shadow-[0_0_24px_rgba(238,98,0,0.5)] cursor-pointer"
          >
            <Sparkles className={`w-4 h-4 ${isAwakening ? 'animate-spin' : ''}`} />
            <span>{isAwakening ? 'Awakening...' : 'Awaken the Athenas'}</span>
          </button>

          <nav className="hidden md:flex items-center gap-4 text-xs font-medium text-[#FBA17E]">
            <button
              type="button"
              onClick={() => onOpenModal('about')}
              className="hover:text-[#FF9A00] transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('privacy')}
              className="hover:text-[#FF9A00] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile View Toggle */}
      <div className="sm:hidden flex items-center justify-center gap-2 px-4 pb-3">
        <div className="flex items-center p-1 rounded-full border border-[#FBA17E]/25 bg-[#473606]/50 w-full max-w-xs">
          <button
            type="button"
            onClick={() => onChangeViewMode('surface')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === 'surface'
                ? 'bg-[#FF9A00] text-[#161104]'
                : 'text-[#FBA17E]'
            }`}
          >
            Surface Cortex
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('cross-section')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === 'cross-section'
                ? 'bg-[#FF9A00] text-[#161104]'
                : 'text-[#FBA17E]'
            }`}
          >
            Cross-Section
          </button>
        </div>
      </div>
    </header>
  );
}
