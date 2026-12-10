import { useState } from 'react';
import { BlackEntranceGate } from './components/BlackEntranceGate';
import { MostWantedPoster } from './components/MostWantedPoster';
import { ReasonsSection } from './components/ReasonsSection';
import { SpotifySection } from './components/SpotifySection';
import { CakeAndVoiceSection } from './components/CakeAndVoiceSection';
import { ChampagneBar } from './components/ChampagneBar';
import { ChampagneOverflow } from './components/ChampagneOverflow';

export function App() {
  const [gateOpen, setGateOpen] = useState(true);
  const [partyMode, setPartyMode] = useState(false);
  const [overflowTrigger, setOverflowTrigger] = useState(0);

  return (
    <div className="relative min-h-screen bg-[#000000]">
      {/* Champagne Foam & Bubble Overflow Effect (on bottle pop) */}
      <ChampagneOverflow triggerKey={overflowTrigger} />

      {/* Section 1: Pitch-Black 21+ Entrance Gate (#000000) */}
      <BlackEntranceGate isOpen={gateOpen} onUnlock={() => setGateOpen(false)} />

      {/* Main 6-Section Solo Mobile Experience */}
      <main className="relative z-10 flex flex-col">
        {/* Section 2: Black & White "MOST WANTED" Mugshot Poster (#FACC15) */}
        <MostWantedPoster onReplayGate={() => setGateOpen(true)} />

        {/* Section 3: "21 Reasons I Love Chiro" (#2563EB) */}
        <ReasonsSection />

        {/* Section 4: Spotify Playlist — "Songs That Remind Me of You" (#16A34A) */}
        <SpotifySection />

        {/* Section 5: Birthday Cake (Mic Blow) + HBD Voice Note Player (#FF4D8D) */}
        <CakeAndVoiceSection />

        {/* Section 6: The Champagne Bar & Party Mode (#3B2316 — Final Section) */}
        <ChampagneBar
          partyMode={partyMode}
          onBottlePopped={(trigger) => {
            setPartyMode(true);
            setOverflowTrigger(trigger);
          }}
          onResetParty={() => {
            setPartyMode(false);
            setOverflowTrigger(0);
          }}
        />
      </main>
    </div>
  );
}

export default App;
