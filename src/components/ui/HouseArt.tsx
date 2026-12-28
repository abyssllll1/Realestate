import { useId } from 'react';

const skies = [
  ['#2b4bc9', '#f4a58a'],
  ['#1b8f98', '#ffd9a0'],
  ['#14256e', '#5b74dc'],
  ['#c8553a', '#ffd0a6'],
];

function hash(text: string) {
  let value = 7;
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) >>> 0;
  return value;
}

/**
 * Illustrated stand-in for a listing photo that is missing or has expired.
 * The seed picks the sky and building, so each listing keeps its own picture.
 */
export default function HouseArt({ seed = '', className = '' }: { seed?: string; className?: string }) {
  const id = useId();
  const value = hash(seed);
  const [top, bottom] = skies[value % skies.length];
  const isTower = /penthouse|suite|hub|tower|apartment|commercial|skyline/i.test(seed);
  const flip = (value >> 3) % 2 === 1;

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.85" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle cx={flip ? 300 : 90} cy="96" r="24" fill="#fff" opacity="0.75" />
      <path d="M0 214 60 176l44 20 70-52 58 40 52-28 116 58v72H0z" fill="#14256e" opacity="0.35" />
      <g transform={flip ? 'translate(400 0) scale(-1 1)' : undefined}>
        {isTower ? (
          <>
            <path d="M150 62h92v208h-92z" fill="#f6f1ec" />
            <path d="M242 62h26v208h-26z" fill="#a9b1d6" />
            <path d="M86 138h64v132H86z" fill="#c8553a" />
            <path d="M86 138h64v10H86z" fill="#8f3522" />
            {[80, 112, 144, 176, 208].map((y, row) =>
              [162, 190, 218].map((x, col) => (
                <path
                  key={`${x}-${y}`}
                  d={`M${x} ${y}h18v20h-18z`}
                  fill={(value >> (row * 3 + col)) % 2 ? '#ffc46b' : '#2b3c8c'}
                />
              )),
            )}
            <path d="M98 164h40v8H98zm0 24h40v8H98zm0 24h40v8H98z" fill="#ffc46b" />
          </>
        ) : (
          <>
            <path d="M118 184h196v86H118z" fill="#dfe0ec" />
            <path d="M118 184h196v12H118z" fill="#a9b1d6" />
            <path d="M84 116h158v68H84z" fill="#fbf7f2" />
            <path d="M76 108h176v9H76z" fill="#14256e" />
            <path d="M242 92h52v178h-52z" fill="#c8553a" />
            <path d="M282 92h12v178h-12z" fill="#8f3522" />
            <path d="M98 130h84v44H98z" fill="#ffc46b" />
            <path d="M125 130h4v44h-4zm28 0h4v44h-4z" fill="#14256e" />
            <path d="M196 130h32v44h-32z" fill="#2b3c8c" />
            <path d="M134 206h64v64h-64z" fill="#ffc46b" />
            <path d="M164 206h4v64h-4z" fill="#14256e" />
            <path d="M212 212h22v58h-22z" fill="#14256e" />
            <path d="M256 112h12v30h-12zm0 44h12v30h-12z" fill="#ffc46b" />
          </>
        )}
        <path d="M46 270c-12-34-8-78 6-108 14 30 18 74 6 108z" fill="#0f4f56" />
        <path d="M52 162c14 30 18 74 6 108h-6z" fill="#0a3a40" />
        <path d="M338 270c-22-6-24-42 2-50 28-8 46 38 22 50z" fill="#0f4f56" />
      </g>
      <path d="M0 268h400v32H0z" fill="#0e1b52" />
    </svg>
  );
}
