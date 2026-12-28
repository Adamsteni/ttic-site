export default function SchoolCrest({ id = 'schoolCrest', className = 'w-full h-full drop-shadow-sm' }) {
  return (
    <svg id={id} viewBox="0 0 260 180" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Things To Come International Academy Crest">
      <defs>
        <clipPath id="emblemClip">
          <ellipse cx="130" cy="90" rx="122" ry="82" />
        </clipPath>
        <clipPath id="upperSkyClip">
          <rect x="0" y="0" width="260" height="94" />
        </clipPath>
        <path id="topArchPath" d="M 24,96 A 106,72 0 0,1 236,96" fill="none" />
      </defs>

      <ellipse cx="130" cy="90" rx="122" ry="82" fill="#FFFFFF" />

      <g clipPath="url(#emblemClip)">
        <g clipPath="url(#upperSkyClip)">
          <rect x="0" y="0" width="260" height="95" fill="#B8D4E8" />
          <g fill="#FFF200" opacity="0.95">
            <polygon points="130,94 0,78 0,94" />
            <polygon points="130,94 0,42 0,62" />
            <polygon points="130,94 12,8 34,8" />
            <polygon points="130,94 56,0 78,0" />
            <polygon points="130,94 98,0 118,0" />
            <polygon points="130,94 142,0 162,0" />
            <polygon points="130,94 182,0 204,0" />
            <polygon points="130,94 226,8 248,8" />
            <polygon points="130,94 260,42 260,62" />
            <polygon points="130,94 260,78 260,94" />
          </g>
          <circle cx="130" cy="94" r="42" fill="#FFF200" stroke="#F2B705" strokeWidth="2.5" />
        </g>
        <line x1="6" y1="94" x2="254" y2="94" stroke="#F2B705" strokeWidth="3.5" />
      </g>

      <ellipse cx="130" cy="90" rx="122" ry="82" fill="none" stroke="#F2B705" strokeWidth="5" />
      <ellipse cx="130" cy="90" rx="125" ry="85" fill="none" stroke="#0F294A" strokeWidth="1.2" opacity="0.25" />

      <text fontFamily="'Plus Jakarta Sans', Arial, sans-serif" fontWeight="800" fontSize="11.3" fill="#0F294A" letterSpacing="0.45">
        <textPath href="#topArchPath" startOffset="50%" textAnchor="middle">
          THINGS TO COME INTERNATIONAL ACADEMY
        </textPath>
      </text>

      <g transform="translate(68, 72)">
        <path d="M 4,48 Q 34,43 62,53 Q 90,43 120,48 L 116,54 Q 88,49 62,58 Q 36,49 8,54 Z" fill="#0F294A" />
        <path d="M 8,14 Q 36,9 62,21 L 62,51 Q 36,41 6,46 Z" fill="#FAF9F5" stroke="#0F294A" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 12,11 Q 38,6 62,19 L 62,49 Q 38,39 10,44 Z" fill="#FFFDF7" stroke="#0F294A" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M 116,14 Q 88,9 62,21 L 62,51 Q 88,41 118,46 Z" fill="#FAF9F5" stroke="#0F294A" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 112,11 Q 86,6 62,19 L 62,49 Q 86,39 114,44 Z" fill="#FFFDF7" stroke="#0F294A" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M 20,20 Q 38,17 54,24 M 20,27 Q 38,24 54,31 M 20,34 Q 38,31 54,38" stroke="#94A3B8" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <path d="M 104,20 Q 86,17 70,24 M 104,27 Q 86,24 70,31 M 104,34 Q 86,31 70,38" stroke="#94A3B8" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      </g>

      <text x="130" y="151" textAnchor="middle" fontFamily="'Merriweather', Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="13" fill="#0F294A">
        Primus inter pares
      </text>
    </svg>
  );
}
