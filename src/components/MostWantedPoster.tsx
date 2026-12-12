import React, { useState } from 'react';
import { CHIRO_CONFIG } from '../data/chiroConfig';

interface MostWantedPosterProps {
  onReplayGate: () => void;
}

const MugshotFallbackSvg: React.FC = () => (
  <svg
    viewBox="0 0 220 240"
    className="h-full w-full"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Shoulders & Mugshot Placard */}
    <path
      d="M42 240 C42 194 74 176 110 176 C146 176 178 194 178 240 Z"
      fill="#1F2937"
    />
    <rect x="92" y="152" width="36" height="32" rx="10" fill="#D1D5DB" stroke="#111111" strokeWidth="2.5" />

    {/* Head */}
    <rect
      x="62"
      y="44"
      width="96"
      height="120"
      rx="46"
      fill="#E5E7EB"
      stroke="#111111"
      strokeWidth="2.5"
    />
    {/* Hair */}
    <path
      d="M58 86 C56 44 82 26 110 26 C140 26 164 46 162 86 C152 68 136 62 110 64 C84 65 68 72 58 86 Z"
      fill="#111111"
    />
    {/* Ears */}
    <circle cx="60" cy="106" r="9" fill="#E5E7EB" stroke="#111111" strokeWidth="2.5" />
    <circle cx="160" cy="106" r="9" fill="#E5E7EB" stroke="#111111" strokeWidth="2.5" />
    {/* Eyes & Smile */}
    <circle cx="92" cy="102" r="5" fill="#111111" />
    <circle cx="128" cy="102" r="5" fill="#111111" />
    <path
      d="M93 130 Q110 144 127 130"
      stroke="#111111"
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    />

    {/* Mugshot Placard */}
    <rect
      x="60"
      y="196"
      width="100"
      height="34"
      fill="#FFFBEB"
      stroke="#111111"
      strokeWidth="2.5"
    />
    <text
      x="110"
      y="212"
      textAnchor="middle"
      fill="#111111"
      fontSize="8.5"
      fontWeight="800"
      fontFamily="Archivo Black, sans-serif"
    >
      CHIRO // 21
    </text>
    <text
      x="110"
      y="224"
      textAnchor="middle"
      fill="#111111"
      fontSize="7"
      fontWeight="700"
      fontFamily="Plus Jakarta Sans, sans-serif"
    >
      12-10-2026
    </text>
  </svg>
);

const PinterestHatSvg: React.FC = () => (
  <svg
    width="86"
    height="92"
    viewBox="0 0 104 112"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-[3px_3px_0px_#111111]"
  >
    {/* Sparkles */}
    <path
      d="M14 34 L16 26 L18 34 L26 36 L18 38 L16 46 L14 38 L6 36 Z"
      fill="#FFFBEB"
      stroke="#111111"
      strokeWidth="1.8"
    />
    <path
      d="M88 46 L90 40 L92 46 L98 48 L92 50 L90 56 L88 50 L82 48 Z"
      fill="#FACC15"
      stroke="#111111"
      strokeWidth="1.8"
    />
    {/* Striped Cone */}
    <path
      d="M52 22 L20 96 Q52 106 84 96 Z"
      fill="#FFFBEB"
      stroke="#111111"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path d="M40 50 L68 58 L73 70 L34 62 Z" fill="#FF4D8D" stroke="#111111" strokeWidth="2" />
    <path d="M29 74 L78 83 L82 94 L23 87 Z" fill="#FACC15" stroke="#111111" strokeWidth="2" />
    {/* Scalloped Trim */}
    <circle cx="25" cy="97" r="6" fill="#2563EB" stroke="#111111" strokeWidth="2" />
    <circle cx="38" cy="100" r="6" fill="#FACC15" stroke="#111111" strokeWidth="2" />
    <circle cx="52" cy="101" r="6" fill="#FFFBEB" stroke="#111111" strokeWidth="2" />
    <circle cx="66" cy="100" r="6" fill="#FACC15" stroke="#111111" strokeWidth="2" />
    <circle cx="79" cy="97" r="6" fill="#2563EB" stroke="#111111" strokeWidth="2" />
    {/* Pom-Pom */}
    <circle cx="52" cy="18" r="11" fill="#FF4D8D" stroke="#111111" strokeWidth="2.5" />
    <circle cx="46" cy="14" r="3.5" fill="#FFFBEB" />
  </svg>
);

const HEIGHT_TICKS = ['6\'2"', '6\'0"', '5\'10"', '5\'8"', '5\'6"'];

export const MostWantedPoster: React.FC<MostWantedPosterProps> = ({
  onReplayGate,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative z-10 w-full border-b-[2.5px] border-[#111111] bg-[#000000] text-[#111111]">
      <div className="mx-auto flex w-full max-w-[430px] flex-col px-4 py-6">
        {/* Top Bar */}
        <div className="mb-4 flex items-center justify-between">
          <span className="brutal-border bg-[#FFFBEB] px-2.5 py-1 font-archivo text-[10px] tracking-wider uppercase text-[#111111] brutal-shadow-yellow">
            {CHIRO_CONFIG.mugshot.eyebrow}
          </span>
          <button
            type="button"
            onClick={onReplayGate}
            className="cursor-pointer border-[2.5px] border-[#FACC15] bg-[#FACC15] px-2.5 py-1 font-archivo text-[10px] uppercase text-[#111111] transition hover:bg-[#FFFBEB]"
          >
            LOCK GATE
          </button>
        </div>

        {/* Cream / Newsprint MOST WANTED Poster Card */}
        <div className="brutal-border relative bg-[#FFFBEB] p-4 brutal-shadow-yellow">
          {/* Poster Header */}
          <div className="border-b-[2.5px] border-[#111111] pb-2 text-center">
            <h2 className="font-anton text-[54px] leading-[0.88] tracking-tight text-[#111111]">
              {CHIRO_CONFIG.mugshot.posterHeader}
            </h2>
            <p className="mt-1 font-archivo text-[10px] tracking-widest uppercase text-[#111111]/80">
              {CHIRO_CONFIG.mugshot.subjectId}
            </p>
          </div>

          {/* Mugshot Photo Frame with Height Line Ruler + Tilted Birthday Hat */}
          <div className="relative mx-auto mt-14 w-[250px]">
            {/* Cute Pinterest Birthday Hat tilted playfully on top */}
            <div className="pointer-events-none absolute -top-[16px] left-[62px] z-20 -rotate-12">
              <PinterestHatSvg />
            </div>

            <div className="brutal-border relative h-[250px] w-full overflow-hidden bg-[#F3F4F6]">
              {/* Subtle Height-Line / Ruler Graphic Behind Photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-between py-4"
              >
                {HEIGHT_TICKS.map((tick) => (
                  <div
                    key={tick}
                    className="flex items-center border-b border-[#111111]/25 px-2 pb-0.5"
                  >
                    <span className="font-archivo text-[9px] text-[#111111]/55">
                      {tick}
                    </span>
                  </div>
                ))}
              </div>

              {/* High-Contrast Black & White Mugshot */}
              <div className="relative z-10 h-full w-full grayscale contrast-125">
                {!imgError ? (
                  <img
                    src={CHIRO_CONFIG.mugshot.photoPath}
                    alt={`${CHIRO_CONFIG.fullName} Mugshot`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-contain object-bottom"
                  />
                ) : (
                  <MugshotFallbackSvg />
                )}
              </div>
            </div>
          </div>

          {/* Bold Charge Stamp */}
          <div className="mt-4 -rotate-1 border-[2.5px] border-[#111111] bg-[#FF4D8D] px-3 py-2 text-center brutal-shadow-sm">
            <p className="font-archivo text-xs tracking-wide uppercase text-[#FFFBEB]">
              {CHIRO_CONFIG.mugshot.chargeStamp}
            </p>
          </div>

          {/* Playful Rap Sheet */}
          <div className="mt-4 border-t-[2.5px] border-[#111111] pt-3">
            <p className="font-archivo text-[10px] tracking-wider uppercase text-[#111111]">
              {CHIRO_CONFIG.mugshot.rapSheetTitle}
            </p>
            <ul className="mt-2 space-y-1.5">
              {CHIRO_CONFIG.mugshot.charges.map((charge) => (
                <li
                  key={charge}
                  className="text-xs font-extrabold leading-snug text-[#111111]"
                >
                  {charge}
                </li>
              ))}
            </ul>

            <div className="brutal-border mt-3.5 bg-[#FACC15] px-3 py-1.5 text-center font-archivo text-[10px] tracking-wider uppercase text-[#111111]">
              {CHIRO_CONFIG.mugshot.rewardTag}
            </div>
          </div>
        </div>

        {/* Next Section Link */}
        <div className="mt-6 text-center">
          <a
            href="#reasons-section"
            className="brutal-border inline-block bg-[#FFFBEB] px-4 py-1.5 font-archivo text-[11px] tracking-wider uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#111111] hover:text-[#FACC15]"
          >
            {CHIRO_CONFIG.mugshot.scrollPrompt}
          </a>
        </div>
      </div>
    </section>
  );
};
