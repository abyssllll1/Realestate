/** Skyline illustrations for the two cities: Badshahi Mosque and Faisal Mosque. */
export default function CityArt({ city, className = '' }: { city: 'Lahore' | 'Islamabad'; className?: string }) {
  if (city === 'Lahore') {
    const dome = (cx: number, base: number, r: number) =>
      `M${cx - r * 0.82} ${base}C${cx - r * 1.35} ${base - r * 0.9} ${cx - r * 0.5} ${base - r * 1.35} ${cx} ${base - r * 1.85}C${cx + r * 0.5} ${base - r * 1.35} ${cx + r * 1.35} ${base - r * 0.9} ${cx + r * 0.82} ${base}z`;
    const domes = [
      { cx: 262, base: 268, r: 38 },
      { cx: 538, base: 268, r: 38 },
      { cx: 400, base: 256, r: 58 },
    ];
    return (
      <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
        <path d="M0 0h800v440H0z" fill="#e9a07c" />
        <circle cx="560" cy="150" r="62" fill="#ffdfb0" />
        <path d="M0 300c120-24 240-10 400-16s280-8 400 10v146H0z" fill="#d97f5f" />
        {[88, 712].map((x) => (
          <g key={x}>
            <path d={`M${x - 15} 370 ${x - 11} 108h22l4 262z`} fill="#b1452c" />
            <path d={`M${x + 3} 108h8l4 262h-8z`} fill="#8a321e" />
            <path d={`M${x - 18} 186h36v8h-36zM${x - 18} 104h36v8h-36z`} fill="#fbeee4" />
            <path d={dome(x, 84, 15)} fill="#fbeee4" />
            <path d={`M${x - 10} 84h20v20h-20z`} fill="#b1452c" />
          </g>
        ))}
        {domes.map(({ cx, base, r }) => (
          <g key={cx}>
            <path d={dome(cx, base, r)} fill="#fff6ee" />
            <path
              d={`M${cx} ${base - r * 1.85}C${cx + r * 0.5} ${base - r * 1.35} ${cx + r * 1.35} ${base - r * 0.9} ${cx + r * 0.82} ${base}H${cx + r * 0.3}C${cx + r * 0.8} ${base - r} ${cx + r * 0.2} ${base - r * 1.4} ${cx} ${base - r * 1.85}z`}
              fill="#d9c0ba"
            />
            <path d={`M${cx - 1.5} ${base - r * 2.2}h3v${r * 0.4}h-3z`} fill="#ffc46b" />
          </g>
        ))}
        <path d="M176 266h448v104H176z" fill="#c8553a" />
        <path d="M176 262h448v9H176z" fill="#fbeee4" />
        <path d="M338 236h124v134H338z" fill="#b1452c" />
        <path d="M338 232h124v8H338z" fill="#fbeee4" />
        <path d="M362 370v-68q0-24 38-44 38 20 38 44v68z" fill="#fbeee4" />
        <path d="M372 370v-64q0-18 28-34 28 16 28 34v64z" fill="#6e2413" />
        {[202, 246, 290, 484, 528, 572].map((x) => (
          <g key={x}>
            <path d={`M${x} 370v-52q0-14 14-24 14 10 14 24v52z`} fill="#fbeee4" />
            <path d={`M${x + 4} 370v-50q0-10 10-18 10 8 10 18v50z`} fill="#6e2413" />
          </g>
        ))}
        <path d="M0 368h800v72H0z" fill="#7d2616" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <path d="M0 0h800v440H0z" fill="#8fd6d6" />
      <circle cx="210" cy="120" r="50" fill="#f3fbf6" />
      <path d="M0 250c80-60 130-90 200-70s90-70 180-60 100 60 180 40 130-60 240-10v290H0z" fill="#5bb7bd" />
      <path d="M0 310c100-50 180-60 270-40s150-60 250-40 170 40 280 14v196H0z" fill="#2a8d96" />
      {[214, 586].map((x) => (
        <g key={x}>
          <path d={`M${x - 9} 372V112L${x} 62l9 50v260z`} fill="#fff" />
          <path d={`M${x + 1} 372V66l8 46v260z`} fill="#bfd4e0" />
          <path d={`M${x - 14} 142h28v7h-28z`} fill="#1d3fbf" />
        </g>
      ))}
      <path d="M400 130 246 372h308z" fill="#fff" />
      <path d="M400 130 554 372H446z" fill="#c3d5e4" />
      <path d="M400 130 330 372h36zM400 130l64 242h-18z" fill="#90a9c6" />
      <path d="M400 214 350 372h100z" fill="#1d3fbf" />
      <path d="M400 214v158h50z" fill="#14256e" />
      <path d="M398.500 96h3v36h-3z" fill="#ffc46b" />
      <path d="M0 368h800v72H0z" fill="#07545d" />
      {[60, 104, 150, 650, 700, 752].map((x, i) => (
        <path key={x} d={`M${x} ${290 - (i % 2) * 26}c18 34 20 64 9 92h-18c-11-28-9-58 9-92z`} fill="#0a4049" />
      ))}
    </svg>
  );
}
