import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BrainAtlas from './components/BrainAtlas';
import InspectorDrawer from './components/InspectorDrawer';
import SignalRelayPanel from './components/SignalRelayPanel';
import InfoModal from './components/InfoModal';
import { BRAIN_REGIONS } from './data/brainData';
import { AWAKEN_SCENARIOS } from './data/scenarios';

export default function App() {
  const [viewMode, setViewMode] = useState('surface');
  const [selectedRegionId, setSelectedRegionId] = useState('prefrontal');
  const [isAwakening, setIsAwakening] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showRelayPanel, setShowRelayPanel] = useState(false);
  const [activeScenario, setActiveScenario] = useState(null);
  const [awakenStep, setAwakenStep] = useState(0);
  const [modalType, setModalType] = useState(null);

  useEffect(() => {
    if (!isAwakening || !activeScenario || isPaused) return;

    const current = activeScenario.steps[awakenStep];
    if (current) {
      setSelectedRegionId(current.regionId);
      if (
        current.regionId === 'hippocampus' ||
        current.regionId === 'basalGanglia'
      ) {
        setViewMode('cross-section');
      }
    }

    const timer = setTimeout(() => {
      if (awakenStep < activeScenario.steps.length - 1) {
        setAwakenStep((prev) => prev + 1);
      } else {
        setIsAwakening(false);
      }
    }, 2800);

    return () => clearTimeout(timer);
  }, [isAwakening, activeScenario, awakenStep, isPaused]);

  const handleAwaken = () => {
    const candidates = AWAKEN_SCENARIOS.filter(
      (s) => s.id !== activeScenario?.id
    );
    const nextScenario =
      candidates[Math.floor(Math.random() * candidates.length)];
    setActiveScenario(nextScenario);
    setAwakenStep(0);
    setIsPaused(false);
    setShowRelayPanel(true);
    setIsAwakening(true);
  };

  const handleSelectRelayStep = (idx) => {
    if (!activeScenario) return;
    setIsAwakening(false);
    setIsPaused(false);
    setAwakenStep(idx);
    const step = activeScenario.steps[idx];
    if (step) {
      setSelectedRegionId(step.regionId);
      if (
        step.regionId === 'hippocampus' ||
        step.regionId === 'basalGanglia'
      ) {
        setViewMode('cross-section');
      }
    }
  };

  const selectedRegion =
    BRAIN_REGIONS[selectedRegionId] || BRAIN_REGIONS.prefrontal;

  return (
    <div className="min-h-screen bg-[#161104] text-[#FFF8F2] flex flex-col">
      <Navbar
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onAwaken={handleAwaken}
        isAwakening={isAwakening}
        onOpenModal={setModalType}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive 2D SVG Brain Canvas */}
          <div className="lg:col-span-7 xl:col-span-7">
            <BrainAtlas
              viewMode={viewMode}
              selectedRegion={selectedRegionId}
              onSelectRegion={(id) => {
                setIsAwakening(false);
                setShowRelayPanel(false);
                setSelectedRegionId(id);
              }}
              isAwakening={isAwakening}
              activeScenario={activeScenario}
              awakenStep={awakenStep}
            />
          </div>

          {/* Right: Signal Relay Steps or Inspector Drawer */}
          <div className="lg:col-span-5 xl:col-span-5">
            {showRelayPanel && activeScenario ? (
              <SignalRelayPanel
                scenario={activeScenario}
                activeStep={awakenStep}
                isPaused={isPaused}
                isCompleted={!isAwakening}
                onTogglePause={() => setIsPaused((prev) => !prev)}
                onTryAnother={handleAwaken}
                onBackToInspector={() => {
                  setIsAwakening(false);
                  setShowRelayPanel(false);
                }}
                onSelectStep={handleSelectRelayStep}
              />
            ) : (
              <InspectorDrawer region={selectedRegion} />
            )}
          </div>
        </div>
      </main>

      <InfoModal type={modalType} onClose={() => setModalType(null)} />
    </div>
  );
}
