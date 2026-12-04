import React from 'react';
import {
  Pause,
  Play,
  Shuffle,
  ArrowLeft,
  Brain,
  Cpu,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export default function SignalRelayPanel({
  scenario,
  activeStep,
  isPaused,
  isCompleted,
  onTogglePause,
  onTryAnother,
  onBackToInspector,
  onSelectStep,
}) {
  if (!scenario) return null;

  return (
    <aside className="flex flex-col gap-4 rounded-2xl border border-[#FBA17E]/25 bg-[#473606]/45 backdrop-blur-md p-5 sm:p-6">
      {/* Header & Playback Controls */}
      <div className="border-b border-[#FBA17E]/20 pb-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h1 className="font-classical text-lg sm:text-xl font-bold text-[#FFF8F2] tracking-wide">
            Signal Relay <span className="text-[#FF9A00]">Steps</span>
          </h1>
          <button
            type="button"
            onClick={onBackToInspector}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FBA17E] hover:text-[#FF9A00] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Inspector
          </button>
        </div>

        <p className="text-xs text-[#FFF8F2]/80 italic">
          &ldquo;{scenario.prompt}&rdquo;
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {!isCompleted && (
            <button
              type="button"
              onClick={onTogglePause}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#FF9A00]/50 bg-[#161104]/80 hover:bg-[#FF9A00]/15 text-[#FF9A00] text-xs font-semibold transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  Pause
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onTryAnother}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF9A00] hover:bg-[#EE6200] text-[#161104] text-xs font-bold transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Try Another Prompt
          </button>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="flex flex-col gap-2.5">
        {scenario.steps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isDone = isCompleted || idx < activeStep;

          return (
            <div
              key={`${scenario.id}-${step.regionId}-${idx}`}
              onClick={() => onSelectStep(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStep(idx);
                }
              }}
              className={`rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? 'border-[#FF9A00] bg-[#161104]/90 p-4 shadow-[0_0_20px_rgba(255,154,0,0.16)]'
                  : 'border-[#FBA17E]/20 bg-[#161104]/55 px-3.5 py-2.5 hover:border-[#FBA17E]/45'
              }`}
            >
              {/* Compact Row (always visible) */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      isActive
                        ? 'bg-[#FF9A00] text-[#161104]'
                        : isDone
                          ? 'bg-[#EE6200]/25 text-[#FF9A00] border border-[#FF9A00]/40'
                          : 'bg-[#473606]/70 text-[#FBA17E]/75 border border-[#FBA17E]/25'
                    }`}
                  >
                    {isDone && !isActive ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-[#FFF8F2] truncate">
                      {step.label}
                    </div>
                    <div className="text-[11px] text-[#FBA17E]/80 truncate">
                      {step.athenaName}
                    </div>
                  </div>
                </div>

                {isActive && (
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#FF9A00] shrink-0">
                    Active
                  </span>
                )}
              </div>

              {/* Expanded NeuroAI Comparison */}
              {isActive && (
                <div className="mt-3.5 pt-3 border-t border-[#FBA17E]/20 flex flex-col gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#FBA17E] mb-1">
                      <Brain className="w-3.5 h-3.5" />
                      Metis (Biology)
                    </div>
                    <p className="text-xs leading-relaxed text-[#FFF8F2]/85">
                      {step.metisDetail}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#FF9A00] mb-1">
                      <Cpu className="w-3.5 h-3.5" />
                      Athena (AI Architecture)
                    </div>
                    <p className="text-xs leading-relaxed text-[#FFF8F2]/85">
                      {step.athenaDetail}
                    </p>
                  </div>

                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EE6200]/20 border border-[#EE6200]/40 font-mono text-[11px] text-[#FBA17E]">
                      <ArrowRight className="w-3 h-3 text-[#EE6200] shrink-0" />
                      {step.handoff}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
