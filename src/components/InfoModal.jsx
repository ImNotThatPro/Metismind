import React from 'react';
import { X } from 'lucide-react';

export default function InfoModal({ type, onClose }) {
  if (!type) return null;

  const isAbout = type === 'about';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#FBA17E]/30 bg-[#161104] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#FBA17E]/20 pb-3 mb-4">
          <h2 className="font-classical text-xl font-bold text-[#FF9A00]">
            {isAbout ? 'About MetisMind' : 'Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#FBA17E] hover:text-[#FFF8F2] hover:bg-[#473606] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isAbout ? (
          <div className="space-y-3 text-sm leading-relaxed text-[#FFF8F2]/85">
            <p>
              <strong className="text-[#FBA17E]">MetisMind</strong> is an interactive
              NeuroAI Atlas mapping the functional parallels between human
              neuroanatomy and modern artificial intelligence architectures—<em>The Athenas</em>.
            </p>
            <p>
              Named after Metis (the Greek Titaness of wisdom) and Athena, this
              prototype explores where silicon intelligence draws direct inspiration
              from biology and where it converges independently.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-[#FFF8F2]/85">
            <p>
              MetisMind.com is a static frontend prototype. No personal data,
              telemetry, cookies, or prompts are collected, stored, or transmitted
              to external servers.
            </p>
            <p>
              All anatomical descriptions and AI architecture mappings are served
              locally from static client-side data.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
