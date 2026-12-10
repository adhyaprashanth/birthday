import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, RotateCcw, Sparkles } from 'lucide-react';
import { CHIRO_CONFIG, type ReasonCardItem } from '../data/chiroConfig';

const ReasonCard: React.FC<{
  card: ReasonCardItem;
  isFlipped: boolean;
  onToggle: () => void;
}> = ({ card, isFlipped, onToggle }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Reason ${card.number}: ${isFlipped ? card.reason : 'Tap to flip'}`}
      style={{ perspective: '900px' }}
      className="h-[172px] w-full cursor-pointer text-left focus:outline-none"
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
          className="brutal-border absolute inset-0 flex flex-col items-center justify-between bg-[#111111] p-2.5 text-[#FFFBEB] brutal-shadow-sm"
        >
          <div className="flex w-full items-center justify-between">
            <span className="h-2 w-2 rounded-full bg-[#FF4D8D]" />
            <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
          </div>

          <div className="flex flex-col items-center">
            <span className="font-anton text-4xl leading-none text-[#FACC15]">
              {card.number}
            </span>
            <span className="mt-1.5 border border-[#FFFBEB]/40 px-1.5 py-0.5 font-archivo text-[7.5px] tracking-wider uppercase text-[#FFFBEB]">
              TAP TO FLIP
            </span>
          </div>

          <div className="h-1.5 w-full bg-[#FACC15]" />
        </div>

        {/* CARD FRONT (Flipped: Photo + Reason) */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="brutal-border absolute inset-0 flex flex-col justify-between overflow-hidden bg-[#FFFBEB] p-1.5 text-[#111111] brutal-shadow-sm"
        >
          {/* Photo Slot */}
          <div className="relative h-[74px] w-full overflow-hidden border-[1.5px] border-[#111111] bg-[#2563EB]/15">
            {!imgError ? (
              <img
                src={card.image}
                alt={`Reason ${card.number}`}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#FACC15]/30 text-[#111111]">
                <Camera className="h-4 w-4 text-[#111111]/80" />
                <span className="mt-0.5 font-archivo text-[7px] uppercase text-[#111111]/80">
                  PHOTO {card.number}
                </span>
              </div>
            )}
            <span className="absolute left-1 top-1 border border-[#111111] bg-[#FACC15] px-1 font-archivo text-[7.5px] text-[#111111]">
              #{card.number}
            </span>
          </div>

          {/* Reason Text */}
          <div className="flex flex-1 items-center px-0.5 pt-1">
            <p className="line-clamp-4 text-[9.5px] leading-[1.22] font-extrabold text-[#111111]">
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
      className="relative z-10 w-full border-b-[2.5px] border-[#111111] bg-[#2563EB] text-[#111111]"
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

        {/* 3-Column Mobile Grid of 21 3D Flip Cards */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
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
        <div className="mt-5 grid grid-cols-2 gap-3">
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
