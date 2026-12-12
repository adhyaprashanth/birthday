import { useState } from 'react';
import { BlackEntranceGate } from './components/BlackEntranceGate';
import { MostWantedPoster } from './components/MostWantedPoster';
import { ReasonsSection } from './components/ReasonsSection';
import { SpotifySection } from './components/SpotifySection';
import { LetterSection } from './components/LetterSection';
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

      {/* Section 1: Electric-Yellow 21+ Entrance Gate (#FACC15) */}
      <BlackEntranceGate isOpen={gateOpen} onUnlock={() => setGateOpen(false)} />

      {/* Main Solo Mobile Experience */}
      <main className="relative z-10 flex flex-col">
        {/* Section 2: Black & White "MOST WANTED" Mugshot Poster (#000000) */}
        <MostWantedPoster onReplayGate={() => setGateOpen(true)} />

        {/* Section 3: "21 Reasons I Love Chiro" Collage (Dark Cobalt #0F2557) */}
        <ReasonsSection />

        {/* Section 4: Spotify Playlist (Dark Forest Green #0B3B1E) */}
        <SpotifySection />

        {/* Section 5: Interactive Envelope Letter (Dark Plum #2D1635) */}
        <LetterSection />

        {/* Section 6: Birthday Cake (Mic Blow) + HBD Voice Note Player (Dark Berry #5E1232) */}
        <CakeAndVoiceSection />

        {/* Section 7: The Champagne Bar & Party Mode (Dark Bar Brown #2A180F) */}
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
