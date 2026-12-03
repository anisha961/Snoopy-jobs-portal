// Crisp, hand-inked Peanuts-inspired SVG illustrations for your portal
export const SnoopyGradLogo = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Graduation Cap */}
    <polygon points="50,8 85,22 50,35 15,22" fill="#0f2544" stroke="#0f2544" strokeWidth="3" strokeLinejoin="round" />
    <path d="M82 23 V38" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="82" cy="40" r="3" fill="#facc15" />
    {/* Beagle Head */}
    <path d="M30 42 C25 32, 48 26, 66 34 C82 40, 88 52, 82 62 C76 70, 56 68, 44 65 C34 62, 28 52, 30 42 Z" fill="#ffffff" stroke="#0f2544" strokeWidth="3.5" />
    {/* Floppy Black Ear */}
    <path d="M31 44 C20 48, 18 68, 26 72 C33 75, 38 62, 36 48 Z" fill="#0f2544" stroke="#0f2544" strokeWidth="3" />
    {/* Nose & Smile */}
    <ellipse cx="83" cy="51" rx="5.5" ry="4" fill="#0f2544" />
    <circle cx="58" cy="45" r="2.8" fill="#0f2544" />
    <path d="M56 58 Q66 64 75 58" stroke="#0f2544" strokeWidth="2.8" strokeLinecap="round" />
    {/* Red Collar */}
    <path d="M36 66 L54 69" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

export const SnoopyTypingDoodle = ({ className = "w-24 h-20" }) => (
  <svg viewBox="0 0 140 100" className={className} fill="none">
    {/* Retro Monitor */}
    <rect x="78" y="18" width="46" height="36" rx="5" fill="#cbd5e1" stroke="#0f2544" strokeWidth="3" />
    <rect x="84" y="24" width="34" height="22" rx="2" fill="#22c55e" stroke="#0f2544" strokeWidth="2" />
    <path d="M90 31 H110 M90 37 H104" stroke="#0f2544" strokeWidth="2" strokeLinecap="round" />
    <rect x="92" y="54" width="18" height="8" fill="#94a3b8" stroke="#0f2544" strokeWidth="2.5" />
    <rect x="68" y="62" width="60" height="8" rx="3" fill="#e2e8f0" stroke="#0f2544" strokeWidth="2.5" />
    {/* Snoopy Typing */}
    <path d="M22 46 C20 34, 42 28, 56 36 C68 42, 70 52, 62 58 C52 63, 34 60, 22 46 Z" fill="#ffffff" stroke="#0f2544" strokeWidth="3" />
    <path d="M23 46 C14 50, 13 66, 20 69 C26 71, 30 60, 28 49 Z" fill="#0f2544" />
    <circle cx="64" cy="48" r="4" fill="#0f2544" />
    <circle cx="48" cy="43" r="2.2" fill="#0f2544" />
    {/* Body & Paws */}
    <path d="M30 60 C24 72, 26 86, 44 86 L56 86 C56 74, 48 64, 40 61 Z" fill="#ffffff" stroke="#0f2544" strokeWidth="3" />
    <path d="M44 68 L68 64" stroke="#0f2544" strokeWidth="3" strokeLinecap="round" />
    <path d="M29 61 L43 62" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const SnoopyBikeDoodle = ({ className = "w-24 h-20" }) => (
  <svg viewBox="0 0 140 100" className={className} fill="none">
    {/* Wheels */}
    <circle cx="34" cy="74" r="16" fill="#ffffff" stroke="#0f2544" strokeWidth="3" />
    <circle cx="104" cy="74" r="16" fill="#ffffff" stroke="#0f2544" strokeWidth="3" />
    {/* Bike Frame */}
    <path d="M34 74 L58 50 L88 50 L104 74 M58 50 L68 74 L34 74 M88 50 L82 36" stroke="#0f2544" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* Basket with Envelopes */}
    <rect x="86" y="34" width="22" height="16" rx="2" fill="#fde047" stroke="#0f2544" strokeWidth="2.5" />
    {/* Snoopy Riding */}
    <path d="M44 26 C44 16, 62 12, 74 18 C82 22, 84 30, 76 34 C66 38, 50 36, 44 26 Z" fill="#ffffff" stroke="#0f2544" strokeWidth="2.8" />
    <path d="M44 25 C34 26, 30 34, 35 37 C40 39, 46 33, 47 27 Z" fill="#0f2544" />
    <circle cx="80" cy="25" r="3.5" fill="#0f2544" />
    <path d="M52 35 L56 54 L76 42" stroke="#0f2544" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const HeartPulseStamp = () => (
  <svg viewBox="0 0 100 56" className="w-20 h-11 mx-auto" fill="none">
    <path d="M50 48 C50 48 22 31 22 17 C22 10 28 5 35 5 C41 5 46 9 50 14 C54 9 59 5 65 5 C72 5 78 10 78 17 C78 31 50 48 50 48 Z" fill="#f87171" stroke="#0f2544" strokeWidth="2.8" />
    <path d="M6 28 H32 L38 16 L46 40 L54 22 L60 28 H94" stroke="#0f2544" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SnoopyMusicStamp = () => (
  <svg viewBox="0 0 100 56" className="w-20 h-11 mx-auto" fill="none">
    <path d="M35 34 C33 22, 50 16, 63 22 C73 27, 74 36, 66 42 C56 47, 40 44, 35 34 Z" fill="#ffffff" stroke="#0f2544" strokeWidth="2.8" />
    {/* Headphones */}
    <path d="M34 30 C34 15, 58 12, 60 26" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
    <rect x="29" y="25" width="9" height="14" rx="4" fill="#60a5fa" stroke="#0f2544" strokeWidth="2.5" />
    <circle cx="70" cy="32" r="3.5" fill="#0f2544" />
    {/* Music Notes */}
    <path d="M16 20 V10 L24 8 V18 M78 18 V9 L86 7 V16" stroke="#0f2544" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="14" cy="20" r="2.5" fill="#0f2544" />
    <circle cx="76" cy="18" r="2.5" fill="#0f2544" />
  </svg>
);