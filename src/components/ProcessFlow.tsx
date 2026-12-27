'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useAnimationFrame, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  Package,
  PackageCheck,
  Pause,
  Play,
  Printer,
  Scissors,
  Truck,
  Zap,
} from 'lucide-react';
import { Cargo, Customer, EmptyCarton, Inspector, Scanner, WaitingTruck } from './ProcessArt';

const steps = [
  {
    title: 'Raw Material Procurement',
    desc: 'We source premium-grade polypropylene granules and materials from certified suppliers, ensuring the foundation of quality starts at the very beginning.',
    icon: Package,
  },
  {
    title: 'Fabric Roll Inspection',
    desc: 'Every incoming fabric roll undergoes thorough quality inspection for weave consistency, tensile strength, and material integrity.',
    icon: ClipboardCheck,
  },
  {
    title: 'Fabric Preparation',
    desc: 'The inspected fabric is prepared for cutting through alignment, cleaning, and conditioning processes to ensure optimal processing.',
    icon: Factory,
  },
  {
    title: 'Precision Cutting',
    desc: 'Automated fabric cutting machines cut the material to exact specifications with millimeter precision, minimizing waste and maximizing consistency.',
    icon: Scissors,
  },
  {
    title: 'Printing Operations',
    desc: 'Our multi-color printing machines produce vibrant, fade-resistant prints with sharp brand logos and custom designs on each bag.',
    icon: Printer,
  },
  {
    title: 'Stitching Process',
    desc: 'High-precision stitching machines create durable seams that can withstand heavy loads, ensuring every bag performs reliably.',
    icon: Zap,
  },
  {
    title: 'Quality Assurance',
    desc: 'Rigorous multi-point quality checks including tensile testing, visual inspection, and dimensional accuracy verification.',
    icon: CheckCircle2,
  },
  {
    title: 'Packaging',
    desc: 'Finished bags are carefully counted, bundled, and packaged to prevent damage during transportation and storage.',
    icon: PackageCheck,
  },
  {
    title: 'Dispatch',
    desc: 'Timely dispatch to clients across Andhra Pradesh, Tamil Nadu, and Karnataka with reliable logistics partners.',
    icon: Truck,
  },
];

/** Desktop grid cells: the middle row runs right-to-left so the path winds. */
const cells = [
  'md:col-start-1 md:row-start-1',
  'md:col-start-2 md:row-start-1',
  'md:col-start-3 md:row-start-1',
  'md:col-start-3 md:row-start-2',
  'md:col-start-2 md:row-start-2',
  'md:col-start-1 md:row-start-2',
  'md:col-start-1 md:row-start-3',
  'md:col-start-2 md:row-start-3',
  'md:col-start-3 md:row-start-3',
];

const SPEED = 400; // px per second
const WORK_SECONDS = 1.1; // pause at each step while the work happens
const INSPECT_SECONDS = 2.4;
const HOLD_SECONDS = 5; // rest at the customer before looping

const QA = 6;
const PACKING = 7;
const DISPATCH = 8;
const CUTTING = 3;
const END = steps.length;

interface Point {
  x: number;
  y: number;
}

interface Track {
  d: string;
  points: Point[];
  /** Distance along the path at which each stop is reached. */
  stops: number[];
  total: number;
  winding: boolean;
}

function buildTrack(points: Point[], width: number): Track {
  const winding = Math.abs(points[0].y - points[1].y) < 4;
  // Park the truck beside the customer rather than on top of them.
  if (winding) points[END] = { ...points[END], x: points[END].x + 48 };

  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const stops = [0];
  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (!winding) {
      // Single column: sway gently left and right between stops.
      const sway = i % 2 ? 14 : -14;
      const third = (b.y - a.y) / 3;
      d += ` C ${a.x + sway} ${a.y + third}, ${b.x + sway} ${b.y - third}, ${b.x} ${b.y}`;
    } else if (Math.abs(a.y - b.y) < 4) {
      d += ` L ${b.x} ${b.y}`;
    } else {
      // Turn through the side gutter to reach the next row.
      const right = a.x > width / 2;
      const edge = right ? width - 20 : 20;
      const r = 28;
      const inner = right ? edge - r : edge + r;
      d += ` L ${inner} ${a.y} Q ${edge} ${a.y} ${edge} ${a.y + r}`;
      d += ` L ${edge} ${b.y - r} Q ${edge} ${b.y} ${inner} ${b.y} L ${b.x} ${b.y}`;
    }
    probe.setAttribute('d', d);
    stops.push(probe.getTotalLength());
  }

  return { d, points, stops, total: stops[stops.length - 1], winding };
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Where the cargo is after `seconds`, and which step last finished its work. */
function positionAt(track: Track, seconds: number) {
  let left = seconds;
  for (let i = 0; i < END; i++) {
    const work = i === QA ? INSPECT_SECONDS : WORK_SECONDS;
    // The cargo changes halfway through the pause, so the work is visible.
    if (left < work) return { distance: track.stops[i], stage: left > work / 2 ? i : Math.max(0, i - 1), done: false };
    left -= work;
    const length = track.stops[i + 1] - track.stops[i];
    const travel = length / SPEED;
    if (left < travel) return { distance: track.stops[i] + length * easeInOut(left / travel), stage: i, done: false };
    left -= travel;
  }
  return { distance: track.total, stage: left > 0.6 ? END : DISPATCH, done: left > HOLD_SECONDS };
}

export default function ProcessFlow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const trackRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const fabricRef = useRef<SVGPathElement>(null);
  const cargoRef = useRef<SVGGElement>(null);
  const spinRef = useRef<SVGGElement>(null);
  const elapsed = useRef(0);

  const [track, setTrack] = useState<Track | null>(null);
  const [reached, setReached] = useState(-1);
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const inView = useInView(rootRef);
  const reducedMotion = useReducedMotion();

  // The path is drawn through the real stop positions, so it stays aligned
  // whatever the screen size or card height.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => {
      const box = root.getBoundingClientRect();
      const points = stopRefs.current.flatMap((stop) => {
        if (!stop) return [];
        const b = stop.getBoundingClientRect();
        return [{ x: b.left - box.left + b.width / 2, y: b.top - box.top + b.height / 2 }];
      });
      if (points.length === END + 1) setTrack(buildTrack(points, box.width));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const draw = useCallback((t: Track, distance: number, nextStage: number) => {
    const path = trackRef.current;
    if (!path || !trailRef.current || !fabricRef.current || !cargoRef.current) return;
    trailRef.current.style.strokeDashoffset = `${t.total - distance}`;
    // Fabric is only laid out until it reaches the cutting table.
    fabricRef.current.style.strokeDashoffset = `${t.total - Math.min(distance, t.stops[CUTTING])}`;

    const at = path.getPointAtLength(distance);
    const before = path.getPointAtLength(Math.max(0, distance - 2));
    const after = path.getPointAtLength(Math.min(t.total, distance + 2));
    const angle = Math.atan2(after.y - before.y, after.x - before.x);
    // Ride on top of the line along the rows; stay centred on it going down.
    const lift = t.winding ? 37 * Math.abs(Math.cos(angle)) : 0;
    const flip = t.winding && nextStage >= DISPATCH && Math.cos(angle) < -0.1 ? -1 : 1;
    const scale = t.winding ? 1 : 0.8;
    cargoRef.current.setAttribute('transform', `translate(${at.x} ${at.y - lift}) scale(${scale * flip} ${scale})`);
    spinRef.current?.setAttribute('transform', `rotate(${(distance / 22) * (180 / Math.PI)})`);

    setReached(t.stops.filter((stop) => stop <= distance + 1).length - 1);
    setStage(nextStage);
  }, []);

  useAnimationFrame((_, delta) => {
    if (!track || !inView) return;
    if (reducedMotion) {
      draw(track, track.total, END);
      return;
    }
    if (!track.winding) {
      // Phones: the list is taller than the screen, so the cargo follows the scroll.
      const top = rootRef.current?.getBoundingClientRect().top ?? 0;
      const startY = track.points[0].y;
      const progress = (window.innerHeight * 0.6 - top - startY) / (track.points[END].y - startY);
      const distance = track.total * Math.min(1, Math.max(0, progress));
      const passed = track.stops.filter((stop) => stop <= distance + 1).length - 1;
      draw(track, distance, Math.max(0, passed));
      return;
    }
    if (!paused) elapsed.current += Math.min(delta, 100) / 1000;
    const position = positionAt(track, elapsed.current);
    if (position.done) elapsed.current = 0;
    draw(track, position.distance, position.stage);
  });

  const delivered = stage >= END;
  const setStop = (i: number) => (el: HTMLSpanElement | null) => {
    stopRefs.current[i] = el;
  };
  const place = (i: number, dx = 0, dy = -5) =>
    track ? `translate(${track.points[i].x + dx} ${track.points[i].y + dy})` : undefined;

  return (
    <div>
      <div ref={rootRef} data-stage={stage} className="relative md:px-14">
        <ol className="relative grid gap-8 md:grid-cols-3 md:gap-x-6 md:gap-y-6">
          {steps.map((step, i) => (
            <li key={step.title} className={`flex items-stretch gap-3 md:flex-col md:gap-8 ${cells[i]}`}>
              <div className="flex w-16 shrink-0 items-center justify-center md:h-24 md:w-full md:items-end">
                <span ref={setStop(i)} className="h-4 w-4" />
              </div>
              <div
                className={`relative w-full min-w-0 flex-1 rounded-2xl border bg-white p-5 pt-8 transition-all duration-300 md:text-center lg:p-6 lg:pt-9 ${
                  reached === i ? 'border-secondary-400 shadow-xl' : 'border-neutral-200 shadow-sm'
                }`}
              >
                <span
                  className={`absolute -top-5 left-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white font-heading text-lg font-bold text-white shadow transition-colors duration-300 md:left-1/2 md:-translate-x-1/2 ${
                    reached === i ? 'bg-secondary-500' : 'bg-primary-900'
                  }`}
                >
                  {i + 1}
                </span>
                {i === QA && (
                  <svg viewBox="-104 -92 146 94" className="mb-4 h-24 md:hidden" aria-hidden="true">
                    <g transform="translate(-72 0)">
                      <Inspector />
                    </g>
                    <g transform="translate(0 -32)">
                      <Cargo stage={QA} />
                    </g>
                    <Scanner active={reached === QA} />
                  </svg>
                )}
                <step.icon className="mb-3 h-6 w-6 text-secondary-500 md:mx-auto" aria-hidden="true" />
                <h3 className="mb-2 font-heading text-lg font-bold text-neutral-900">{step.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{step.desc}</p>
              </div>
            </li>
          ))}

          <li className="flex items-stretch gap-3 md:col-span-3 md:row-start-4 md:flex-col md:items-center md:gap-3">
            <div className="flex w-16 shrink-0 items-center justify-center md:h-24 md:w-full md:items-end">
              <span ref={setStop(END)} className="h-4 w-4" />
            </div>
            <div
              className={`w-full min-w-0 flex-1 rounded-2xl bg-gradient-to-br from-primary-900 to-primary-950 p-6 text-white transition-all duration-500 md:max-w-2xl md:p-8 md:text-center ${
                delivered ? 'shadow-2xl ring-4 ring-secondary-400' : 'shadow-lg'
              }`}
            >
              <svg viewBox="-44 -102 88 104" className="mb-4 h-24 rounded-xl bg-white p-2 md:hidden" aria-hidden="true">
                <Customer unpacking />
              </svg>
              <h3 className="mb-2 font-heading text-2xl font-bold md:text-3xl">Ready for You to Experience</h3>
              <p className="mb-6 text-sm leading-relaxed text-white/80 md:text-base">
                Nine careful steps later, your bags are finished, checked and ready to go to work for your business.
              </p>
              <Link
                href="/contact"
                className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-secondary-500 px-7 py-3 font-semibold text-white hover:bg-secondary-600"
              >
                Request a Quote
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </li>
        </ol>

        {/* Drawn above the stops so the cargo passes in front of them. */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <pattern id="pp-weave" width={6} height={6} patternUnits="userSpaceOnUse">
              <rect width={6} height={6} fill="#fdba74" />
              <path d="M 0 0 H 3 V 3 H 0 Z M 3 3 H 6 V 6 H 3 Z" fill="#fff4ea" />
            </pattern>
          </defs>
          {track && (
            <>
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                {track.winding && (
                  <path
                    d={`M ${track.points[END].x} ${track.points[END].y} h -125`}
                    className="stroke-primary-100"
                    strokeWidth={10}
                  />
                )}
                <path ref={trackRef} d={track.d} className="stroke-primary-100" strokeWidth={10} />
                <path
                  ref={trailRef}
                  d={track.d}
                  className="stroke-primary-300"
                  strokeWidth={4}
                  strokeDasharray={`${track.total} ${track.total}`}
                  style={{ strokeDashoffset: track.total }}
                />
                <path
                  ref={fabricRef}
                  d={track.d}
                  stroke="url(#pp-weave)"
                  strokeWidth={10}
                  strokeLinecap="butt"
                  strokeDasharray={`${track.total} ${track.total}`}
                  style={{ strokeDashoffset: track.total }}
                />
              </g>
              {track.points.slice(0, track.winding ? END : END + 1).map((p, i) => (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={7}
                  strokeWidth={3}
                  className={reached >= i ? 'fill-secondary-500 stroke-white' : 'fill-white stroke-primary-300'}
                />
              ))}

              {track.winding && (
                <>
                  <g transform={place(QA, -72)}>
                    <Inspector />
                  </g>
                  {stage < PACKING && (
                    <g transform={place(PACKING, 0, -37)}>
                      <EmptyCarton />
                    </g>
                  )}
                  {stage < DISPATCH && (
                    <g transform={place(DISPATCH, 0, -37)}>
                      <WaitingTruck />
                    </g>
                  )}
                  <g transform={place(END, -80)}>
                    <g transform="scale(0.8)">
                      <Customer unpacking={delivered} />
                    </g>
                  </g>
                </>
              )}

              {/* With reduced motion, show every stage in place instead of moving one item. */}
              {reducedMotion &&
                track.winding &&
                steps.map((step, i) => (
                  <g key={step.title} transform={place(i, 0, -37)}>
                    <Cargo stage={i} />
                  </g>
                ))}

              <g ref={cargoRef} transform="translate(-200 -200)">
                <Cargo stage={stage} spinRef={spinRef} />
              </g>

              {track.winding && (
                <g transform={place(QA)}>
                  <Scanner active={reached === QA} />
                </g>
              )}
            </>
          )}
        </svg>
      </div>

      {track?.winding && !reducedMotion && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            {paused ? 'Play animation' : 'Pause animation'}
          </button>
        </div>
      )}
    </div>
  );
}
