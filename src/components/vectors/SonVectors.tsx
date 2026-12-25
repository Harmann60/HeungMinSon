/** Draw the title as one piece so its width and cap height can adapt independently. */
export function PosterType() {
  return (
    <svg className="poster-type" aria-hidden="true" viewBox="0 0 1200 520" preserveAspectRatio="none" fill="currentColor">
      <path d="M383 176H229V142C229 114 221 98 195 98C174 98 161 110 161 131C161 156 172 167 208 185L278 219C361 259 390 297 390 375C390 466 337 520 194 520C60 520 0 475 0 372V337H158V381C158 408 169 422 194 422C220 422 231 412 231 388C231 359 214 348 174 329L109 298C35 262 5 222 5 150C5 47 69 0 197 0C322 0 383 43 383 145Z" />
      <path fillRule="evenodd" d="M400 164Q400 0 594 0Q788 0 788 164V356Q788 520 594 520Q400 520 400 356ZM560 140V380Q560 419 594 419Q628 419 628 380V140Q628 101 594 101Q560 101 560 140Z"/>
      <path d="M805 512V8H966L1064 277L1057 8H1200V512H1045L941 240L948 512Z"/>
    </svg>
  )
}

// Brush lettering of the nickname, used as a marginal note on the poster.
export function SonnyLettering() {
  return (
    <svg className="nickname" viewBox="0 0 342 158" fill="currentColor" aria-hidden="true">
      <path d="M101 48C123 28 132 11 109 16C83 21 31 50 34 62C37 72 110 60 105 87C100 111 35 128 9 115C-2 109 2 99 23 93C34 90 52 89 58 91C28 96 16 103 18 105C27 110 86 97 92 86C96 79 38 83 25 74C3 59 44 24 85 10C129-6 148 17 114 44C108 48 105 50 101 48Z"/>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="8.6" d="M133 74C129 61 104 88 111 96C119 105 144 72 138 67C129 61 129 89 157 73L146 96Q189 50 183 73C177 91 165 105 202 74L195 94Q238 48 230 74C218 111 238 84 257 69Q244 111 281 71C270 96 239 151 217 149C201 145 250 111 310 93"/>
        <path strokeWidth="2" d="M123 45Q152 11 121 9M42 62Q171 70 28 116M257 81L265 66M278 85L291 62M192 88L214 69M312 94L330 89"/>
      </g>
      <path d="M38 145C95 118 226 109 340 110C266 115 162 121 64 147L76 141L38 149Z"/>
    </svg>
  )
}

export function KoreaFlag() {
  return (
    <svg viewBox="-36 -24 72 48" width="30" role="img" aria-label="South Korea">
      <path fill="white" d="M-36 -24h72v48h-72Z" />
      <g transform="rotate(33.69)">
        <circle r="12" fill="#cd2e3a" />
        <path d="M-12 0a6 6 0 0 0 12 0a6 6 0 0 1 12 0a12 12 0 0 1-24 0" fill="#0047a0" />
        <path stroke="#111" strokeWidth="2" d="M-19-9V9M-22-9V9M-25-9V9M19-9V9M22-9V9M25-9V9" />
        <path stroke="white" d="M17 0h10"/>
      </g>
      <g transform="rotate(-33.69)">
        <path stroke="#111" strokeWidth="2" d="M-19-9V9M-22-9V9M-25-9V9M19-9V9M22-9V9M25-9V9" />
        <path stroke="white" d="M-23.5 0h3M17 0h3.5M23.5 0H27"/>
      </g>
    </svg>
  )
}
