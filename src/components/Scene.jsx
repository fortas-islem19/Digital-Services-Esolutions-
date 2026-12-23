import { motion, useReducedMotion } from 'motion/react';

const B = '#0049af', M = '#2f7be0', L = '#519bfe', P = '#cfe2fd';
const spring = { type: 'spring', stiffness: 120, damping: 16 };
const loop = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra });

/** Media buying : la courbe de résultats monte avec la formule. */
function Ads({ level, move }) {
  const heights = [22, 30, 27, 42, 50, 66, 84].map((h, i) => h * (0.45 + level * 0.23) + i * level * 0.6);
  const top = (i) => 142 - heights[i];
  const d = heights.map((_, i) => `${i ? 'L' : 'M'}${42 + i * 40} ${top(i) - 14}`).join('');
  return (
    <>
      <path d="M20 142H300" stroke={B} strokeWidth="2" />
      {heights.map((h, i) => (
        <motion.rect key={i} x={28 + i * 40} width="28" rx="3" fill={i > 4 ? B : i > 2 ? M : L}
          initial={false} animate={{ height: h, y: 142 - h }} transition={{ ...spring, delay: i * 0.04 }} />
      ))}
      <motion.path fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        initial={false} animate={{ d }} transition={spring} />
      <motion.g initial={false} animate={{ x: 282, y: top(6) - 14 }} transition={spring}>
        {move && <motion.circle r="7" fill="none" stroke={B} strokeWidth="2" animate={{ scale: [1, 2.6], opacity: [0.8, 0] }} transition={loop(1.6, { ease: 'easeOut' })} />}
        <circle r="6" fill="#fff" stroke={B} strokeWidth="3" />
      </motion.g>
    </>
  );
}

/** Audiovisuel : cadre vertical et banc de montage, avec plus de clips selon la formule. */
function Media({ level, move }) {
  const rows = [
    [[0, 46], [50, 30], [84, 58], [146, 40]],
    [[14, 62], [80, 34], [118, 66]],
    [[0, 28], [32, 52], [88, 26], [118, 50]],
  ];
  const speed = 4.4 - level * 0.7;
  return (
    <>
      <rect x="22" y="16" width="76" height="130" rx="10" fill={B} />
      <motion.path d="M50 62V100L80 81Z" fill="#fff" stroke="#fff" strokeWidth="5" strokeLinejoin="round" animate={move ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={move ? loop(1.8) : undefined} />
      <rect x="32" y="132" width="56" height="4" rx="2" fill={M} />
      {move && <motion.rect x="32" y="132" height="4" rx="2" fill="#fff" initial={{ width: 0 }} animate={{ width: 56 }} transition={{ duration: speed, repeat: Infinity, ease: 'linear' }} />}
      <g transform="translate(114 38)">
        {rows.map((row, r) => row.map(([x, w], i) => {
          const on = r < Math.max(1, level);
          return <motion.rect key={`${r}${i}`} x={x} y={r * 32} width={w} height="24" rx="4"
            initial={false} animate={{ fill: on ? [L, M, B][(i + r) % 3] : P, scaleY: on ? 1 : 0.6 }}
            transition={{ ...spring, delay: i * 0.05 }} />;
        }))}
        <motion.g initial={{ x: 40 }} animate={move ? { x: [0, 186] } : { x: 40 }} transition={move ? { duration: speed, repeat: Infinity, ease: 'linear' } : undefined}>
          <path d="M0 -12V98" stroke="#071a38" strokeWidth="2" /><path d="M-6 -20H6V-12L0 -6L-6 -12Z" fill="#071a38" />
        </motion.g>
      </g>
    </>
  );
}

/** Closing : l'appel en cours, puis l'accord. */
function Closing({ level, move }) {
  const bars = [14, 30, 20, 46, 28, 60, 38, 52, 24, 40, 18, 30, 12];
  return (
    <>
      <circle cx="46" cy="81" r="28" fill={L} />
      <path d="M36 70c0 14 8 22 22 22l3-8-8-5-4 4c-4-2-6-4-8-8l4-4-4-8z" fill="#fff" />
      {bars.map((h, i) => (
        <motion.rect key={i} x={90 + i * 11} y={81 - h / 2} width="6" height={h} rx="3" fill={i % 3 ? M : B}
          initial={{ scaleY: 0.35 }}
          animate={move ? { scaleY: [0.35, 0.6 + level * 0.2, 0.45, 0.5 + level * 0.2, 0.35] } : { scaleY: level ? 0.9 : 0.4 }}
          transition={move ? loop(1.5 + (i % 4) * 0.22, { delay: i * 0.05 }) : undefined} />
      ))}
      <motion.circle cx="274" cy="81" r="28" initial={false} animate={{ fill: level ? B : P }} />
      <motion.path d="M261 82l9 9 18-20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
        initial={false} animate={{ pathLength: level ? 1 : 0, opacity: level ? 1 : 0 }} transition={{ duration: 0.5 }} />
    </>
  );
}

/** Sites web : la page s'assemble bloc par bloc. */
function Web({ level, move }) {
  const blocks = [
    [44, 50, 104, 12, B], [44, 68, 76, 8, L], [44, 84, 40, 14, M], [170, 50, 106, 48, P],
    [44, 108, 70, 26, L], [125, 108, 70, 26, M], [206, 108, 70, 26, B],
  ];
  const shown = [3, 4, 5, 7, 7][level];
  return (
    <>
      <rect x="28" y="14" width="264" height="132" rx="10" fill="#fff" stroke={B} strokeWidth="2.5" />
      <path d="M28 36H292" stroke={B} strokeWidth="2.5" />
      {[42, 54, 66].map((x) => <circle key={x} cx={x} cy="25" r="3.5" fill={L} />)}
      {blocks.map(([x, y, w, h, f], i) => (
        <motion.rect key={i} x={x} y={y} width={w} height={h} rx="3" fill={f}
          initial={false} animate={i < shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.18, y: 8, scale: 0.94 }}
          transition={{ ...spring, delay: i * 0.05 }} />
      ))}
      <motion.path d="M0 0V20L5.5 15.5L9 23L12.5 21.5L9 14H16Z" fill="#071a38" stroke="#fff" strokeWidth="1.5"
        initial={{ x: 70, y: 90 }} animate={move ? { x: [70, 230, 150, 70], y: [90, 70, 118, 90] } : undefined}
        transition={loop(6)} />
    </>
  );
}

const SCENES = { ads: Ads, media: Media, closing: Closing, web: Web };

export default function Scene({ id, level }) {
  const move = !useReducedMotion();
  const Draw = SCENES[id];
  return (
    <svg className="scene" viewBox="0 0 320 160" aria-hidden="true">
      <Draw level={level} move={move} />
    </svg>
  );
}
