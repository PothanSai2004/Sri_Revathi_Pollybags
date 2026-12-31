import type { Ref } from 'react';

/*
 * Small illustrations for the production flow. Each piece of cargo is drawn in
 * a 72 x 64 box centred on 0,0, so its base sits at y = 32. People and scenes
 * are drawn with their feet at y = 0.
 */

const FABRIC = '#f8fafc';
const WEAVE = '#cbd5e1';
const INK = '#475569';
const BLUE = '#0b3d91';
const ORANGE = '#f97316';
const CARD = '#d6a56b';
const CARD_DARK = '#b98246';
const SKIN = '#b9784f';
const HAIR = '#1e293b';

function FabricRoll({ spinRef }: { spinRef?: Ref<SVGGElement> }) {
  return (
    <g stroke={INK} strokeWidth={1.5}>
      <path d="M -17 -9 L -1 -23 A 22 22 0 0 1 29 9 L 13 25 Z" fill="#e2e8f0" />
      <path d="M 4 -13 l 15 -13 M 13 -5 l 15 -12 M 17 6 l 14 -12" stroke={WEAVE} />
      <circle cx={-3} cy={9} r={22} fill={FABRIC} />
      <g transform="translate(-3 9)">
        <g ref={spinRef} fill="none">
          <path d="M 0 -6 A 7 7 0 1 1 -7 1 A 10 10 0 0 1 10 -4 A 13 13 0 1 1 -14 3 A 16 16 0 0 1 14 -10" stroke="#94a3b8" />
          <circle r={5} fill={CARD} stroke={CARD_DARK} />
        </g>
      </g>
    </g>
  );
}

function Weave() {
  return <path d="M -20 -14 H 20 M -20 -4 H 20 M -20 6 H 20 M -20 16 H 20 M -12 -22 V 26 M 0 -22 V 26 M 12 -22 V 26" stroke={WEAVE} strokeWidth={1} />;
}

function Print() {
  return (
    <g>
      <rect x={-20} y={14} width={40} height={6} fill={ORANGE} />
      <circle cy={-3} r={11} fill={BLUE} />
      <text y={2.5} textAnchor="middle" fontSize={7} fontWeight={700} fill="#fff" stroke="none">
        SRPB
      </text>
    </g>
  );
}

/** A flat, unsewn piece of fabric with cut edges. */
function CutPiece({ printed = false }: { printed?: boolean }) {
  return (
    <g>
      <rect x={-22} y={-24} width={44} height={54} fill={FABRIC} />
      <Weave />
      {printed && <Print />}
      <rect x={-22} y={-24} width={44} height={54} fill="none" stroke={INK} strokeWidth={1.5} strokeDasharray="5 3" />
    </g>
  );
}

function Sack({ approved = false }: { approved?: boolean }) {
  return (
    <g>
      <path
        d="M -21 -28 Q 0 -23 21 -28 Q 17 -20 22 -8 Q 25 12 21 31 Q 0 33 -21 31 Q -25 12 -22 -8 Q -17 -20 -21 -28 Z"
        fill={FABRIC}
        stroke={INK}
        strokeWidth={1.5}
      />
      <Print />
      <path d="M -18 -21 Q 0 -17 18 -21 M -19 26 Q 0 28 19 26" fill="none" stroke={ORANGE} strokeWidth={2} strokeDasharray="4 3" />
      {approved && (
        <g transform="translate(20 -20)">
          <circle r={9} fill="#16a34a" stroke="#fff" strokeWidth={2} />
          <path d="M -4 0 l 3 3 l 5 -6" fill="none" stroke="#fff" strokeWidth={2} />
        </g>
      )}
    </g>
  );
}

function OpenCarton({ filled = false }: { filled?: boolean }) {
  return (
    <g>
      {filled &&
        [-15, 0, 15].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 1 ? -10 : -6}) scale(0.5)`}>
            <Sack />
          </g>
        ))}
      <path d="M -27 0 L -36 -9 L -10 -9 L 0 0 L 10 -9 L 36 -9 L 27 0 Z" fill={CARD_DARK} opacity={filled ? 0 : 1} />
      <path d="M -27 0 l -8 9 M 27 0 l 8 9" stroke={CARD_DARK} strokeWidth={4} />
      <rect x={-27} y={0} width={54} height={32} fill={CARD} stroke={CARD_DARK} strokeWidth={1.5} />
      <path d="M 0 0 V 32" stroke={CARD_DARK} strokeWidth={1.5} />
    </g>
  );
}

function Truck({ loaded = false }: { loaded?: boolean }) {
  return (
    <g>
      {loaded && (
        <g>
          <rect x={-31} y={-18} width={38} height={33} fill={CARD} stroke={CARD_DARK} strokeWidth={1.5} />
          <rect x={-15} y={-18} width={6} height={33} fill="#f1d3a8" />
        </g>
      )}
      <rect x={-36} y={15} width={70} height={7} rx={1} fill={HAIR} />
      <path d="M 11 15 V -8 H 23 Q 27 -8 29 -4 L 35 7 V 18 H 11 Z" fill={BLUE} />
      <path d="M 16 -3 H 23 L 28 7 H 16 Z" fill="#dbeafe" />
      <rect x={32} y={10} width={4} height={4} fill={ORANGE} />
      {[-22, 22].map((x) => (
        <g key={x}>
          <circle cx={x} cy={23} r={9} fill={HAIR} />
          <circle cx={x} cy={23} r={4} fill={WEAVE} />
        </g>
      ))}
    </g>
  );
}

/** What is on the line once the given step (0-based) has done its work. */
export function Cargo({ stage, spinRef }: { stage: number; spinRef?: Ref<SVGGElement> }) {
  if (stage < 3) return <FabricRoll spinRef={spinRef} />;
  if (stage === 3) return <CutPiece />;
  if (stage === 4) return <CutPiece printed />;
  if (stage === 5) return <Sack />;
  if (stage === 6) return <Sack approved />;
  if (stage === 7) return <OpenCarton filled />;
  return <Truck loaded={stage === 8} />;
}

export function EmptyCarton() {
  return <OpenCarton />;
}

export function WaitingTruck() {
  return <Truck />;
}

export function Inspector() {
  return (
    <g>
      <path d="M -6 0 V -28 M 6 0 V -28" stroke={HAIR} strokeWidth={8} />
      <rect x={-12} y={-58} width={24} height={34} rx={6} fill={BLUE} />
      <path d="M -8 -58 V -24 M 8 -58 V -24" stroke={ORANGE} strokeWidth={4} />
      <circle cy={-69} r={10} fill={SKIN} />
      <path d="M -12 -71 A 12 12 0 0 1 12 -71 H 16 V -68 H -12 Z" fill={ORANGE} />
      <path d="M -9 -52 L -13 -38 L 4 -36 M 9 -52 L 17 -42 L 12 -36" fill="none" stroke={SKIN} strokeWidth={5} strokeLinecap="round" />
      <g transform="translate(8 -39) rotate(-8)">
        <rect x={-7} y={-9} width={14} height={18} rx={1} fill="#fff" stroke={INK} strokeWidth={1.5} />
        <path d="M -4 -4 H 4 M -4 0 H 4 M -4 4 H 2" stroke="#16a34a" strokeWidth={1.5} />
      </g>
    </g>
  );
}

export function Scanner({ active }: { active: boolean }) {
  return (
    <g>
      <path d="M -34 -76 H 34 L 28 0 H -28 Z" fill="#22c55e" className="transition-opacity duration-300" opacity={active ? 0.25 : 0} />
      <path d="M -38 0 V -80 H 38 V 0" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-16} y={-88} width={32} height={14} rx={3} fill={HAIR} />
      <circle cy={-81} r={4} fill={active ? '#4ade80' : ORANGE} />
    </g>
  );
}

/** The customer: waits for the delivery, then lifts a sack out of the box. */
export function Customer({ unpacking }: { unpacking: boolean }) {
  return (
    <g>
      <path d="M -7 0 V -34 M 7 0 V -34" stroke={INK} strokeWidth={9} />
      <rect x={-15} y={-70} width={30} height={40} rx={8} fill={ORANGE} />
      <path d="M -13 -84 Q -14 -98 0 -98 Q 14 -98 13 -84 L 13 -74 H -13 Z" fill={HAIR} />
      <circle cy={-82} r={11} fill={SKIN} />
      <path d="M -11 -85 Q -2 -86 4 -93 Q 10 -90 11 -85 Q 11 -96 0 -96 Q -11 -96 -11 -85 Z" fill={HAIR} />
      <circle cx={-4} cy={-82} r={1.3} fill={HAIR} />
      <circle cx={4} cy={-82} r={1.3} fill={HAIR} />
      <path d="M -4 -77 Q 0 -73 4 -77" fill="none" stroke={HAIR} strokeWidth={1.5} strokeLinecap="round" />
      {unpacking ? (
        <g>
          <g transform="translate(0 -46) scale(0.72)">
            <Sack />
          </g>
          <path d="M -13 -63 L -23 -50 L -14 -42 M 13 -63 L 23 -50 L 14 -42" fill="none" stroke={SKIN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(0 -32)">
            <path d="M -27 0 l -10 8 M 27 0 l 10 8" stroke={CARD_DARK} strokeWidth={4} />
            <rect x={-27} y={0} width={54} height={32} fill={CARD} stroke={CARD_DARK} strokeWidth={1.5} />
            <path d="M 0 0 V 32" stroke={CARD_DARK} strokeWidth={1.5} />
          </g>
        </g>
      ) : (
        <path d="M -13 -63 L -19 -38 M 13 -63 L 19 -38" fill="none" stroke={SKIN} strokeWidth={6} strokeLinecap="round" />
      )}
    </g>
  );
}
