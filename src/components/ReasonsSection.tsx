import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, RotateCcw, Sparkles } from 'lucide-react';
import { CHIRO_CONFIG, type ReasonCardItem } from '../data/chiroConfig';

const ASPECT_HEIGHT_CLASS: Record<ReasonCardItem['aspect'], string> = {
  portrait: 'h-[215px]',
  tall: 'h-[255px]',
  square: 'h-[168px]',
  landscape: 'h-[132px]',
};

const ReasonCard: React.FC<{
  card: ReasonCardItem;
  isFlipped: boolean;
  onToggle: () => void;
}> = ({ card, isFlipped, onToggle }) => {
  const [imgError, setImgError] = useState(false);
  const [detectedAspect, setDetectedAspect] = useState<ReasonCardItem['aspect']>(
    card.aspect
  );

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (!naturalWidth || !naturalHeight) return;
    const ratio = naturalWidth / naturalHeight;
    if (ratio > 1.2) {
      setDetectedAspect('landscape');
    } else if (ratio < 0.72) {
      setDetectedAspect('tall');
    } else if (ratio < 0.92) {
      setDetectedAspect('portrait');
    } else {
      setDetectedAspect('square');
    }
  };

  const heightClass = ASPECT_HEIGHT_CLASS[detectedAspect];

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Reason ${card.number}: ${isFlipped ? card.reason : 'Tap to flip'}`}
      style={{ perspective: '900px' }}
      className={`mb-2.5 block w-full break-inside-avoid cursor-pointer text-left focus:outline-none ${heightClass}`}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {/* CARD BACK (Face-Down: 01..21) */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="brutal-border absolute inset-0 flex flex-col items-center justify-between bg-[#111111] p-3 text-[#FFFBEB] brutal-shadow-sm"
        >
          <div className="flex w-full items-center justify-between">
            <span className="h-2 w-2 rounded-full bg-[#FF4D8D]" />
            <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
          </div>

          <div className="flex flex-col items-center">
            <span className="font-anton text-4xl leading-none text-[#FACC15]">
              {card.number}
            </span>
            <span className="mt-1.5 border border-[#FFFBEB]/40 px-1.5 py-0.5 font-archivo text-[8px] tracking-wider uppercase text-[#FFFBEB]">
              TAP TO FLIP
            </span>
          </div>

          <div className="h-1.5 w-full bg-[#FACC15]" />
        </div>

        {/* CARD FRONT (Full-Bleed Photo + Reason Text Overlaid on Top) */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="brutal-border absolute inset-0 overflow-hidden bg-[#111111] text-[#FFFBEB] brutal-shadow-sm"
        >
          {!imgError ? (
            <img
              src={card.image}
              alt={`Reason ${card.number}`}
              onLoad={handleImageLoad}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#1E3A8A] pb-10 text-[#FFFBEB]/80">
              <Camera className="h-5 w-5" />
              <span className="mt-1 font-archivo text-[8px] uppercase">
                PHOTO {card.number}
              </span>
            </div>
          )}

          {/* Number Badge */}
          <span className="absolute left-2 top-2 z-10 border-[1.5px] border-[#111111] bg-[#FACC15] px-1.5 py-0.5 font-archivo text-[8.5px] text-[#111111]">
            #{card.number}
          </span>

          {/* Dark Gradient Scrim + Reason Text Overlaid on Top of Photo */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-2.5 pb-2.5 pt-8">
            <p className="text-[11px] leading-[1.25] font-extrabold text-[#FFFBEB] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
              {card.reason}
            </p>
          </div>
        </div>
      </motion.div>
    </button>
  );
};

export const ReasonsSection: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const cards = CHIRO_CONFIG.reasonsSection.cards;

  const toggleCard = (id: string) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFlipAll = () => {
    setFlippedIds(cards.map((c) => c.id));
  };

  const handleResetCards = () => {
    setFlippedIds([]);
  };

  return (
    <section
      id="reasons-section"
      className="relative z-10 w-full border-b-[2.5px] border-[#111111] bg-[#0F2557] text-[#111111]"
    >
      <div className="mx-auto flex w-full max-w-[430px] flex-col px-4 py-8">
        {/* Header Card */}
        <div className="brutal-border bg-[#FFFBEB] p-5 brutal-shadow">
          <div className="flex items-center justify-between">
            <span className="brutal-border inline-block bg-[#FACC15] px-2.5 py-0.5 font-archivo text-[10px] tracking-wider uppercase text-[#111111]">
              {CHIRO_CONFIG.reasonsSection.eyebrow}
            </span>
            <span className="font-archivo text-[10px] uppercase text-[#111111]">
              {flippedIds.length}/{cards.length} FLIPPED
            </span>
          </div>
          <h2 className="font-anton mt-3 text-[40px] leading-[0.94] tracking-tight text-[#111111]">
            {CHIRO_CONFIG.reasonsSection.title}
          </h2>
          <p className="mt-2 text-xs font-bold leading-relaxed text-[#111111]/85">
            {CHIRO_CONFIG.reasonsSection.subtitle}
          </p>
        </div>

        {/* 2-Column Masonry Collage of 21 3D Flip Cards */}
        <div className="mt-5 columns-2 gap-2.5">
          {cards.map((card) => (
            <ReasonCard
              key={card.id}
              card={card}
              isFlipped={flippedIds.includes(card.id)}
              onToggle={() => toggleCard(card.id)}
            />
          ))}
        </div>

        {/* Flip All / Reset Cards Controls at Bottom of Grid */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleFlipAll}
            className="brutal-border flex cursor-pointer items-center justify-center gap-1.5 bg-[#FACC15] py-3 font-archivo text-xs uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#FFFBEB] active:translate-y-[1px]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{CHIRO_CONFIG.reasonsSection.flipAllLabel}</span>
          </button>
          <button
            type="button"
            onClick={handleResetCards}
            className="brutal-border flex cursor-pointer items-center justify-center gap-1.5 bg-[#FFFBEB] py-3 font-archivo text-xs uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#111111] hover:text-[#FFFBEB] active:translate-y-[1px]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{CHIRO_CONFIG.reasonsSection.resetCardsLabel}</span>
          </button>
        </div>

        {/* Next Section Link */}
        <div className="mt-6 text-center">
          <a
            href="#spotify-section"
            className="brutal-border inline-block bg-[#FFFBEB] px-4 py-1.5 font-archivo text-[11px] tracking-wider uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#16A34A] hover:text-[#FFFBEB]"
          >
            {CHIRO_CONFIG.reasonsSection.scrollPrompt}
          </a>
        </div>
      </div>
    </section>
  );
};
