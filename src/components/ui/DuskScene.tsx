import { MotionValue, motion, useReducedMotion, useTransform } from 'motion/react';

interface DuskSceneProps {
  /** 0 at the top of the page, 1 once the hero has scrolled away. */
  progress: MotionValue<number>;
  isDark: boolean;
}

/** Window panes, in the order their lights come on. */
const panes = [
  { x: 770, y: 296, w: 210, h: 88 },
  { x: 842, y: 440, w: 176, h: 112 },
  { x: 1190, y: 262, w: 26, h: 66 },
  { x: 1190, y: 356, w: 26, h: 66 },
  { x: 1262, y: 436, w: 62, h: 76 },
];

const stars = [
  [90, 40], [210, 120], [330, 30], [455, 95], [560, 28], [640, 150], [730, 60], [835, 120],
  [930, 36], [1020, 92], [1130, 48], [1235, 110], [1330, 34], [1400, 130], [150, 190], [500, 200],
];

function Cypress({ x, base, height }: { x: number; base: number; height: number }) {
  const w = height * 0.15;
  const top = base - height;
  return (
    <g>
      <path
        d={`M${x} ${top}C${x + w} ${top + height * 0.35} ${x + w * 1.25} ${base - height * 0.2} ${x + w * 0.5} ${base}H${x - w * 0.5}C${x - w * 1.25} ${base - height * 0.2} ${x - w} ${top + height * 0.35} ${x} ${top}z`}
        fill="#0b3440"
      />
      <path
        d={`M${x} ${top}C${x - w} ${top + height * 0.35} ${x - w * 1.25} ${base - height * 0.2} ${x - w * 0.5} ${base}H${x - w * 0.1}C${x - w * 0.6} ${base - height * 0.3} ${x - w * 0.3} ${top + height * 0.4} ${x} ${top}z`}
        fill="#2c6a6c"
      />
    </g>
  );
}

/**
 * The home page hero: a villa under the Margalla Hills at sunset. Scrolling
 * moves the hills at different speeds and turns the evening into night.
 */
export default function DuskScene({ progress, isDark }: DuskSceneProps) {
  const reduce = useReducedMotion();
  const night = useTransform(progress, [0, 0.75], isDark ? [0.8, 1] : [0, 1]);
  const drift = (distance: number) => (reduce ? [0, 0] : [0, distance]);
  const farY = useTransform(progress, [0, 1], drift(150));
  const midY = useTransform(progress, [0, 1], drift(95));
  const nearY = useTransform(progress, [0, 1], drift(45));
  const sunY = useTransform(progress, [0, 0.8], drift(210));

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#1b37ab_0%,#2f4cc0_38%,#6f70c8_60%,#e58f8b_78%,#ffc58c_92%)]" />
      <motion.div
        style={{ opacity: night }}
        className="absolute inset-0 bg-[linear-gradient(180deg,#080d2b_0%,#101a50_50%,#25357f_80%,#45519a_100%)]"
      />

      <motion.svg
        style={{ opacity: night }}
        viewBox="0 0 1440 260"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-0 w-full h-[45%]"
      >
        {stars.map(([x, y], index) => (
          <circle key={x} cx={x} cy={y} r={index % 3 === 0 ? 2 : 1.3} fill="#fff" />
        ))}
      </motion.svg>

      <svg
        viewBox="0 0 1440 620"
        className="absolute bottom-0 -right-[3.5rem] sm:-right-10 lg:right-0 w-[52rem] sm:w-[64rem] lg:w-full max-w-none"
      >
        <defs>
          <linearGradient id="dusk-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffb65c" />
            <stop offset="1" stopColor="#ffe3a8" />
          </linearGradient>
          <linearGradient id="dusk-pool" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f2a08b" />
            <stop offset="1" stopColor="#2fb5b8" />
          </linearGradient>
          <pattern id="dusk-jali" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M5 5h12v12H5zM11 2.5 19.5 11 11 19.5 2.5 11z" fill="none" stroke="#14256e" strokeWidth="1.6" />
          </pattern>
          <pattern id="dusk-brick" width="28" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 .5h28M0 7.5h28M7 0v7M21 7v7" stroke="#a33f29" strokeWidth="1" />
          </pattern>
        </defs>

        <motion.g style={{ y: sunY }}>
          <circle cx="652" cy="286" r="46" fill="#fff0cf" />
        </motion.g>

        {/* Margalla Hills, far to near */}
        <motion.g style={{ y: farY }}>
          <path d="M0 392C90 350 150 316 230 330s110-44 200-34 96 52 178 40 120-86 220-78 130 60 220 42 140-60 230-40 110 40 162 46v420H0z" fill="#8d7fc4" />
          <motion.path style={{ opacity: night }} d="M0 392C90 350 150 316 230 330s110-44 200-34 96 52 178 40 120-86 220-78 130 60 220 42 140-60 230-40 110 40 162 46v420H0z" fill="#343a86" />
        </motion.g>
        <motion.g style={{ y: midY }}>
          <path d="M0 452c80-10 120-62 220-54s120 48 220 34 130-66 230-52 150 62 260 44 150-54 270-44 160 34 240 26v400H0z" fill="#5059ac" />
          <motion.path style={{ opacity: night }} d="M0 452c80-10 120-62 220-54s120 48 220 34 130-66 230-52 150 62 260 44 150-54 270-44 160 34 240 26v400H0z" fill="#26307a" />
        </motion.g>
        <motion.g style={{ y: nearY }}>
          <path d="M0 498c120-34 210-24 320-10s180-24 300-22 200 34 330 22 240-40 490-12v320H0z" fill="#2b3a8e" />
          <motion.path style={{ opacity: night }} d="M0 498c120-34 210-24 320-10s180-24 300-22 200 34 330 22 240-40 490-12v320H0z" fill="#1b2560" />
          {/* Faisal Mosque on the skyline */}
          <path d="M452 474 494 420l42 54z" fill="#dfe0f5" />
          <path d="M494 420 536 474h-32z" fill="#a9b0dd" />
          <path d="M446 474v-72l2.500-12 2.500 12v72zM537 474v-72l2.500-12 2.500 12v72z" fill="#dfe0f5" />
        </motion.g>

        <path d="M0 556c180-20 420-16 640-10h800v200H0z" fill="#13205f" />

        {/* Trees behind the house */}
        <Cypress x={716} base={556} height={190} />
        <Cypress x={1352} base={556} height={250} />
        <Cypress x={1396} base={556} height={180} />

        {/* Ground floor */}
        <path d="M806 404h284v152H806z" fill="#c9cbe6" />
        <path d="M806 404h284v26H806z" fill="#7d84bd" />
        <path d="M806 404h14v152h-14z" fill="#ffe6d2" />
        {/* Garage wing */}
        <path d="M1240 404h108v152h-108z" fill="#dcdcec" />
        <path d="M1232 394h124v12h-124z" fill="#14256e" />
        <path d="M1240 406h108v12h-108z" fill="#9aa0cc" />
        {/* Upper floor, cantilevered */}
        <path d="M740 268h360v136H740z" fill="#fbf4ee" />
        <path d="M740 268h12v136h-12z" fill="#ffd2b0" />
        <path d="M740 392h360v12H740z" fill="#d3d1e4" />
        <path d="M724 254h390v14H724z" fill="#14256e" />
        <path d="M724 254h390v3H724z" fill="#ffb48e" />
        <path d="M1000 288h84v96h-84z" fill="#e9e4ea" />
        <path d="M1000 288h84v96h-84z" fill="url(#dusk-jali)" />
        {/* Brick stair tower */}
        <path d="M1100 212h144v344h-144z" fill="#cf5e40" />
        <path d="M1100 212h144v344h-144z" fill="url(#dusk-brick)" />
        <path d="M1218 212h26v344h-26z" fill="#8f3522" opacity="0.65" />
        <path d="M1092 200h160v13h-160z" fill="#14256e" />

        {/* Dark glazing, then the lights */}
        {panes.map((pane) => (
          <path key={`${pane.x}-${pane.y}`} d={`M${pane.x} ${pane.y}h${pane.w}v${pane.h}h-${pane.w}z`} fill="#2a3886" />
        ))}
        {panes.map((pane, index) => (
          <motion.path
            key={`lit-${pane.x}-${pane.y}`}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.7 + index * 0.28 }}
            d={`M${pane.x} ${pane.y}h${pane.w}v${pane.h}h-${pane.w}z`}
            fill="url(#dusk-glass)"
          />
        ))}
        {/* Mullions, curtains, furniture */}
        <path d="M838 296h5v88h-5zm68 0h5v88h-5zM928 440h5v112h-5z" fill="#14256e" />
        <path d="M770 296h20v88h-20zM960 296h20v88h-20z" fill="#fff3da" opacity="0.8" />
        <path d="M860 520h54v32h-54zM872 440h2v30h-2zM862 470h22l-5 12h-12z" fill="#b8552f" />
        <path d="M1130 446h44v110h-44z" fill="#14256e" />
        <path d="M1162 498h4v16h-4z" fill="#ffc46b" />
        {/* Balcony rail */}
        <path d="M752 356h236v3H752zM760 359h2v33h-2zM806 359h2v33h-2zM852 359h2v33h-2zM898 359h2v33h-2zM944 359h2v33h-2zM986 359h2v33h-2z" fill="#14256e" />

        {/* Garden, light spill and pool */}
        <path d="M842 552h176l60 26H782z" fill="#ffc46b" opacity="0.5" />
        <path d="M600 572h190l-34 26H540z" fill="url(#dusk-pool)" />
        <path d="M600 572h190l-4 4H592z" fill="#e9ecff" />
        <Cypress x={792} base={562} height={118} />
        <path d="M1036 556c-14-30 8-44 20-34 6-18 34-12 30 8 16 2 14 26 4 26z" fill="#1c5a60" />
        <path d="M1258 556c-10-22 8-34 18-24 10-14 32-4 26 24z" fill="#0b3440" />
        <path d="M0 596c300-16 900 4 1440-14v60H0z" fill="#0b1448" />
      </svg>
    </div>
  );
}
