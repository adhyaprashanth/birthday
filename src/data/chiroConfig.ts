/**
 * ============================================================================
 * CHIRO'S 21ST BIRTHDAY — CENTRALIZED CONFIG
 * ============================================================================
 * HOW TO DROP IN YOUR REAL PHOTOS, AUDIO & PLAYLIST:
 * 1. CHIRO'S MUGSHOT PHOTO:
 *    Drop his photo into `public/chiro.jpg` (served at `/chiro.jpg`).
 *    (If you use PNG, update `mugshot.photoPath` to `/chiro.png`.)
 *    A clean pop-art fallback avatar is shown automatically if missing.
 *
 * 2. 21 REASONS PHOTOS:
 *    Drop photos into `public/reasons/01.jpg` through `public/reasons/21.jpg`
 *    (or update each `image` path below). Clean styled placeholder frames
 *    appear automatically for any photo not added yet.
 *
 * 3. HBD VOICE NOTE:
 *    Drop your recorded voice note into `public/hbd-voice.mp3`
 *    (served at `/hbd-voice.mp3`), or update `voiceAndCake.voiceNotePath`.
 *
 * 4. SPOTIFY PLAYLIST:
 *    Replace `spotify.playlistId` below with your Spotify playlist ID
 *    (the part after `/playlist/` in your Spotify share link).
 * ============================================================================
 */

export interface GateSecurityOption {
  id: string;
  label: string;
  isCorrect: boolean;
  isBlockTrap?: boolean;
  response: string;
}

export interface ReasonCardItem {
  id: string;
  number: string;
  image: string;
  reason: string;
}

export interface ChampagneBottle {
  id: string;
  number: string;
  name: string;
  shortLabel: string;
  vintage: string;
  foilColor: string;
  glassColor: string;
  labelBg: string;
  labelInk: string;
  accentColor: string;
  toastHeadline: string;
  toastBody: string;
  irlDareOrReward: string;
}

export const CHIRO_CONFIG = {
  fullName: 'Chirag',
  nickname: 'Chiro',
  targetBirthDate: '2005-12-12', // YYYY-MM-DD (12/12/2005) for turning 21

  // SECTION 1: Electric-Yellow 21+ Entrance Gate (#FACC15)
  gate: {
    quickUnlockLabel: 'Quick Unlock',
    headline: 'STOP. 21+ ONLY.',
    subtext: 'CHIRAG ("CHIRO") IS OFFICIALLY 21. VERIFY CLEARANCE TO ENTER.',
    birthDateLabel: 'STEP 01 // BIRTHDATE CHECK',
    birthDateError: 'ACCESS DENIED — ENTER CHIRO’S REAL 21ST BIRTHDATE.',
    securityLabel: 'STEP 02 // SECURITY CHECK',
    securityQuestion: 'Before we let you in, who is your favorite person?',
    securityOptions: [
      {
        id: 'fav-1',
        label: 'Obviously Dhado',
        isCorrect: true,
        response: '100% CORRECT. VIP CLEARANCE GRANTED.',
      },
      {
        id: 'fav-2',
        label: 'Me, myself & I (it’s my 21st!)',
        isCorrect: false,
        response: 'Try again!',
      },
      {
        id: 'fav-3',
        label: 'My other gfs',
        isCorrect: false,
        isBlockTrap: true,
        response: 'EXCUSE ME?! BLOCKED FOR 5 SECONDS!',
      },
    ] as GateSecurityOption[],
    enterButtonText: 'ENTER →',
  },

  // SECTION 2: Black & White "MOST WANTED" Mugshot Poster (#FACC15)
  mugshot: {
    eyebrow: 'CASE NO. 1210-21 // LEVEL 21',
    posterHeader: 'MOST WANTED',
    photoPath: '/chiro.png', // Cutout mugshot photo in public/chiro.png
    chargeStamp: 'WANTED: FOR BEING AN ABSOLUTE CUTIE',
    subjectId: 'SUBJECT: CHIRAG ("CHIRO") • AGE: 21',
    rapSheetTitle: 'OFFICIAL RAP SHEET // CHARGES:',
    charges: [
      '01. Stealing hearts & hoodies without a permit',
      '02. Excessive cuteness & undefeated smile',
      '03. Illegal levels of charm at 2 AM',
      '04. Officially turning 21 and looking this good',
    ],
    rewardTag: 'REWARD: UNLIMITED BIRTHDAY HUGS',
    scrollPrompt: 'NEXT: 21 REASONS ↓',
  },

  // SECTION 3: "21 Reasons I Love Chiro" (#2563EB)
  reasonsSection: {
    eyebrow: 'CHAPTER 02 // 21 FOR 21',
    title: '21 REASONS I LOVE CHIRO',
    subtitle: 'Tap any card to flip it over and reveal a photo + reason.',
    flipAllLabel: 'Flip All',
    resetCardsLabel: 'Reset Cards',
    scrollPrompt: 'NEXT: OUR PLAYLIST ↓',
    cards: [
      { id: 'r1', number: '01', image: '/reasons/01.jpg', reason: 'Your laugh makes every bad day instantly better.' },
      { id: 'r2', number: '02', image: '/reasons/02.jpg', reason: 'How you always steal the aux and nail the vibe.' },
      { id: 'r3', number: '03', image: '/reasons/03.jpg', reason: 'Your late-night snack runs with zero hesitation.' },
      { id: 'r4', number: '04', image: '/reasons/04.jpg', reason: 'The way you look out for the people you love.' },
      { id: 'r5', number: '05', image: '/reasons/05.jpg', reason: 'Your unmatched sense of humor & inside jokes.' },
      { id: 'r6', number: '06', image: '/reasons/06.jpg', reason: 'How effortless it feels just hanging out with you.' },
      { id: 'r7', number: '07', image: '/reasons/07.jpg', reason: 'Your 2 AM deep talks that turn into 4 AM laughs.' },
      { id: 'r8', number: '08', image: '/reasons/08.jpg', reason: 'How you make even boring errands fun.' },
      { id: 'r9', number: '09', image: '/reasons/09.jpg', reason: 'Your confidence & the way you own every room.' },
      { id: 'r10', number: '10', image: '/reasons/10.jpg', reason: 'How you always remember the little details.' },
      { id: 'r11', number: '11', image: '/reasons/11.jpg', reason: 'Your hugs that fix literally everything.' },
      { id: 'r12', number: '12', image: '/reasons/12.jpg', reason: 'How you hype me up when I need it most.' },
      { id: 'r13', number: '13', image: '/reasons/13.jpg', reason: 'Your terrible yet somehow elite dance moves.' },
      { id: 'r14', number: '14', image: '/reasons/14.jpg', reason: 'How you’re down for spontaneous adventures.' },
      { id: 'r15', number: '15', image: '/reasons/15.jpg', reason: 'Your patience even when I’m being indecisive.' },
      { id: 'r16', number: '16', image: '/reasons/16.jpg', reason: 'The way your eyes light up talking about your passions.' },
      { id: 'r17', number: '17', image: '/reasons/17.jpg', reason: 'How safe and calm I feel whenever I’m with you.' },
      { id: 'r18', number: '18', image: '/reasons/18.jpg', reason: 'Your elite taste in food & midnight cravings.' },
      { id: 'r19', number: '19', image: '/reasons/19.jpg', reason: 'How you always make me smile without even trying.' },
      { id: 'r20', number: '20', image: '/reasons/20.jpg', reason: 'Being my favorite person to celebrate life with.' },
      { id: 'r21', number: '21', image: '/reasons/21.jpg', reason: 'Just being 100% you—happy 21st, Chiro!' },
    ] as ReasonCardItem[],
  },

  // SECTION 4: Spotify Playlist ("Songs That Remind Me of You") (#16A34A)
  spotify: {
    eyebrow: 'CHAPTER 03 // SOUNDTRACK',
    title: 'SONGS THAT REMIND ME OF YOU',
    note: 'Press play on our 21st birthday soundtrack—every track has a story.',
    playlistId: '37i9dQZF1DXcBWIGoYBM5M', // <-- Paste your Spotify playlist ID here!
    openInSpotifyLabel: 'Open in Spotify ↗',
    scrollPrompt: 'NEXT: MAKE A WISH ↓',
  },

  // SECTION 5: Birthday Cake (Mic Blow) + HBD Voice Note Player (#FF4D8D)
  voiceAndCake: {
    eyebrow: 'CHAPTER 04 // VOICE NOTE & WISH',
    title: 'HAPPY 21ST, CHIRO!',
    voiceCardLabel: 'SIDE A // HBD VOICE MEMO',
    voiceTitle: 'A Birthday Note For You 🎙️',
    voiceNotePath: '/hbd-voice.mp3', // Drop your audio file at public/hbd-voice.mp3
    voiceFallbackNote: 'Add public/hbd-voice.mp3 to hear your custom voice note!',
    cakeTitle: 'BLOW OUT THE "21" CANDLES',
    cakeSubtitle: 'Allow mic & blow into your phone—or tap the button below!',
    micButtonLabel: 'Enable Mic & Blow 🎤',
    micListeningLabel: 'Listening... Blow Now! 💨',
    tapBlowLabel: 'Tap to Blow Candles 🕯️',
    relightLabel: 'Relight Candles',
    wishHeadline: 'Make a Wish, Chiro!',
    wishSubtext: '21 candles out. Here’s to your biggest, happiest year yet.',
    scrollPrompt: 'FINAL STOP: THE BAR ↓',
  },

  // SECTION 6: The Champagne Bar & Party Mode (#3B2316 — LAST SECTION)
  bar: {
    eyebrow: 'CHAPTER 05 // PRIVATE BAR',
    title: 'THE 21ST CHAMPAGNE BAR',
    subtitle:
      'Tap any bottle on the wooden shelf to pop the cork, overflow the screen, and unlock a birthday toast.',
    partyModeBanner: 'HAPPY 21ST, CHIRO 🍾',
    partyModeSub: 'PARTY MODE ACTIVATED',
    resetBarLabel: 'Reset Bar',
    poppedBadge: 'POPPED!',
    bottles: [
      {
        id: 'level-21',
        number: '01',
        name: '01. LEVEL 21',
        shortLabel: 'LEVEL 21',
        vintage: 'BRUT 21',
        foilColor: '#FACC15',
        glassColor: '#1F3A28',
        labelBg: '#FFFBEB',
        labelInk: '#111111',
        accentColor: '#FF4D8D',
        toastHeadline: 'FIRST POP OF LEVEL 21!',
        toastBody:
          'To officially entering your 21st chapter, Chiro. Zero alarms, zero stress—just celebrating how awesome you are.',
        irlDareOrReward:
          'BIRTHDAY TOAST: Pour yourself a real drink right now and raise a glass to 21!',
      },
      {
        id: 'chiros-special',
        number: '02',
        name: "02. CHIRO'S SPECIAL",
        shortLabel: "CHIRO'S",
        vintage: 'CUVÉE 05',
        foilColor: '#FF4D8D',
        glassColor: '#17251C',
        labelBg: '#FACC15',
        labelInk: '#111111',
        accentColor: '#111111',
        toastHeadline: 'BOTTLED FOR THE KING',
        toastBody:
          '21 years of being effortlessly cool, funny, and my favorite person in the world. You deserve the top-shelf treatment today and always.',
        irlDareOrReward:
          'VIP PERK: Redeemable anytime for a huge hug, a kiss, and full aux control.',
      },
      {
        id: 'midnight-pop',
        number: '03',
        name: '03. MIDNIGHT POP',
        shortLabel: 'MIDNIGHT',
        vintage: 'RESERVE',
        foilColor: '#38BDF8',
        glassColor: '#2B2118',
        labelBg: '#FFFBEB',
        labelInk: '#111111',
        accentColor: '#2563EB',
        toastHeadline: 'TO LATE NIGHTS & MEMORIES',
        toastBody:
          'Here’s to every midnight drive, inside joke, and spontaneous adventure we’ve had—and all the wild 21+ memories waiting for us.',
        irlDareOrReward:
          'CHALLENGE: Text me your favorite memory of us from this past year right now!',
      },
      {
        id: 'no-regrets',
        number: '04',
        name: '04. NO REGRETS',
        shortLabel: 'NO REGRETS',
        vintage: 'EXTRA DRY',
        foilColor: '#A3E635',
        glassColor: '#1E242B',
        labelBg: '#FFFBEB',
        labelInk: '#111111',
        accentColor: '#111111',
        toastHeadline: '21 LOOKS GOOD ON YOU',
        toastBody:
          'No overthinking today, Chiro. Soak in the love, celebrate big, and make 21 your boldest, happiest year yet.',
        irlDareOrReward:
          'FINAL REWARD: Take a celebratory 21st birthday selfie and send it over!',
      },
    ] as ChampagneBottle[],
  },

  footerNote: 'MADE FOR CHIRAG ("CHIRO") • LEVEL 21 • CELEBRATE BIG',
};
