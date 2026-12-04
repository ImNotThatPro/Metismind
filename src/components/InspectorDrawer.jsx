import React from 'react';
import { Brain, Cpu, Dna, GitBranch, Zap, ExternalLink } from 'lucide-react';
import { NEUROAI_GAPS } from '../data/brainData';

export default function InspectorDrawer({ region }) {
  if (!region) return null;

  return (
    <aside className="flex flex-col gap-5 rounded-2xl border border-[#FBA17E]/25 bg-[#473606]/45 backdrop-blur-md p-5 sm:p-6">
      {/* Header */}
      <div className="border-b border-[#FBA17E]/20 pb-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FBA17E] font-semibold mb-1.5">
          <Brain className="w-4 h-4 text-[#FF9A00]" />
          <span>{region.subtitle}</span>
        </div>
        <h1 className="font-classical text-xl sm:text-2xl font-bold text-[#FFF8F2] tracking-wide">
          The Athenas of <span className="text-[#FF9A00]">{region.name}</span>
        </h1>
      </div>

      {/* Biological Role */}
      <section>
        <h2 className="text-xs uppercase tracking-[0.16em] text-[#FBA17E] font-semibold mb-2">
          Biological Role
        </h2>
        <p className="text-sm leading-relaxed text-[#FFF8F2]/90">
          {region.biologicalRole}
        </p>
      </section>

      {/* The Athenas (AI Counterparts) */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs uppercase tracking-[0.16em] text-[#FBA17E] font-semibold flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#FF9A00]" />
            The Athenas (AI Counterparts)
          </h2>
          <span className="text-[11px] text-[#FBA17E]/70">
            {region.athenas.length} architectures
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {region.athenas.map((item) => {
            const isBio = item.lineage.startsWith('Biological');
            return (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-[#FBA17E]/25 bg-[#161104]/70 p-3.5 hover:border-[#FF9A00]/75 hover:bg-[#161104]/90 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-sm font-semibold text-[#FFF8F2] group-hover:text-[#FF9A00] transition-colors inline-flex items-center gap-1.5">
                    {item.name}
                    <ExternalLink className="w-3.5 h-3.5 text-[#FBA17E]/70 group-hover:text-[#FF9A00] transition-colors shrink-0" />
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      isBio
                        ? 'border-[#FF9A00]/50 bg-[#FF9A00]/15 text-[#FF9A00]'
                        : 'border-[#FBA17E]/35 bg-[#FBA17E]/10 text-[#FBA17E]'
                    }`}
                  >
                    {isBio ? (
                      <Dna className="w-3 h-3" />
                    ) : (
                      <GitBranch className="w-3 h-3" />
                    )}
                    {item.lineage}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#FFF8F2]/75">
                  {item.description}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      {/* "What Biology Still Does Better" Callout Card */}
      <section className="rounded-xl border border-[#EE6200] bg-[#161104]/85 p-4 shadow-[0_0_20px_rgba(238,98,0,0.12)]">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-[#EE6200]" />
          <h2 className="text-xs uppercase tracking-[0.16em] text-[#FF9A00] font-bold">
            What Biology Still Does Better
          </h2>
        </div>
        <ul className="flex flex-col gap-2.5">
          {NEUROAI_GAPS.map((gap) => (
            <li key={gap.title} className="text-xs leading-relaxed">
              <span className="font-semibold text-[#FBA17E]">{gap.title}: </span>
              <span className="text-[#FFF8F2]/80">{gap.detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
