import React from 'react';
import { ExternalLink, Music } from 'lucide-react';
import { CHIRO_CONFIG } from '../data/chiroConfig';

export const SpotifySection: React.FC = () => {
  const { eyebrow, title, note, playlistId, openInSpotifyLabel, scrollPrompt } =
    CHIRO_CONFIG.spotify;

  const embedUrl = `https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator`;
  const externalUrl = `https://open.spotify.com/playlist/${playlistId}`;

  return (
    <section
      id="spotify-section"
      className="relative z-10 w-full border-b-2 border-[#111111] bg-[#16A34A] text-[#111111]"
    >
      <div className="mx-auto flex w-full max-w-[430px] flex-col px-4 py-8">
        {/* Editorial Pop Header */}
        <div className="border-2 border-[#111111] bg-[#FFFBEB] p-5 brutal-shadow">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#FACC15] px-2.5 py-0.5 font-archivo text-[10px] tracking-wider uppercase text-[#111111]">
              <Music className="h-3 w-3" />
              <span>{eyebrow}</span>
            </span>
          </div>

          <h2 className="font-anton mt-3 text-[38px] leading-[0.94] tracking-tight text-[#111111]">
            {title}
          </h2>
          <p className="mt-2 text-xs font-bold leading-relaxed text-[#111111]/85">
            {note}
          </p>
        </div>

        {/* Embedded Spotify Playlist */}
        <div className="mt-5 overflow-hidden border-2 border-[#111111] bg-[#111111] brutal-shadow">
          <iframe
            title="Spotify Playlist - Songs That Remind Me of You"
            src={embedUrl}
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block w-full"
          />
        </div>

        {/* Direct Open in Spotify Button */}
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 border-2 border-[#111111] bg-[#FFFBEB] py-3.5 font-archivo text-xs tracking-wide uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#FACC15] active:translate-y-[1px]"
        >
          <span>{openInSpotifyLabel}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        {/* Next Section Link -> Cake & Voice Note */}
        <div className="mt-7 text-center">
          <a
            href="#cake-voice-section"
            className="brutal-border inline-block bg-[#FACC15] px-4 py-1.5 font-archivo text-[11px] tracking-wider uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#FFFBEB]"
          >
            {scrollPrompt}
          </a>
        </div>
      </div>
    </section>
  );
};
