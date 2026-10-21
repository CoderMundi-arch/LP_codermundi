'use client';

import { useEffect, useRef } from 'react';
import type { MotionValue } from 'motion/react';

interface HeroGlobeProps {
  scrollY: MotionValue<number>;
}

/** Globo de pontos (identidade Coder Mundi) desenhado em canvas, com pedidos pulsando em carmim. */
export const HeroGlobe = ({ scrollY }: HeroGlobeProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const stop = startGlobe(canvas, context, scrollY);
    return stop;
  }, [scrollY]);

  return <canvas ref={canvasRef} className="size-full" />;
};

interface Ping {
  point: Point3;
  age: number;
}

type Point3 = readonly [number, number, number];

const POINT_COUNT = 9000;
const TILT = 0.38;
const MAX_PINGS = 12;
const LAND_POINTS = buildLandPoints();

function startGlobe(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, scrollY: MotionValue<number>) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pings: Ping[] = [];
  const view = { width: 0, height: 0, radius: 0, dpr: 1, rotation: 0, pointer: 0, pointerTarget: 0, last: performance.now(), frame: 0 };

  const resize = () => {
    view.dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * view.dpr;
    canvas.height = rect.height * view.dpr;
    view.width = canvas.width;
    view.height = canvas.height;
    view.radius = Math.min(view.width, view.height) * 0.42;
  };
  const handlePointer = (event: PointerEvent) => {
    view.pointerTarget = (event.clientX / window.innerWidth - 0.5) * 0.7;
  };

  const draw = (now: number) => {
    const delta = Math.min(50, now - view.last);
    view.last = now;
    const scroll = Math.min(1, scrollY.get() / 900);
    view.pointer += (view.pointerTarget - view.pointer) * 0.05;
    view.rotation += delta * 0.00012 * (1 + scroll * 5);
    const angle = view.rotation + view.pointer + scroll * 1.4;
    context.clearRect(0, 0, view.width, view.height);
    drawHalo(context, view);
    drawPoints(context, view, angle);
    if (!prefersReducedMotion) updatePings(context, view, angle, pings, delta);
    if (!prefersReducedMotion) view.frame = requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', handlePointer, { passive: true });
  view.frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(view.frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', handlePointer);
  };
}

interface View {
  width: number;
  height: number;
  radius: number;
  dpr: number;
}

function project(point: Point3, angle: number, view: View): Point3 {
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const x = point[0] * cosA - point[2] * sinA;
  const zRot = point[0] * sinA + point[2] * cosA;
  const y = point[1] * Math.cos(TILT) - zRot * Math.sin(TILT);
  const z = point[1] * Math.sin(TILT) + zRot * Math.cos(TILT);
  return [view.width / 2 + x * view.radius, view.height / 2 - y * view.radius, z];
}

function drawHalo(context: CanvasRenderingContext2D, view: View) {
  const gradient = context.createRadialGradient(view.width / 2, view.height / 2, view.radius * 0.3, view.width / 2, view.height / 2, view.radius * 1.3);
  gradient.addColorStop(0, 'rgba(222,16,79,0.12)');
  gradient.addColorStop(1, 'rgba(222,16,79,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, view.width, view.height);
  context.strokeStyle = 'rgba(255,255,255,0.07)';
  context.lineWidth = view.dpr;
  context.beginPath();
  context.arc(view.width / 2, view.height / 2, view.radius, 0, Math.PI * 2);
  context.stroke();
}

function drawPoints(context: CanvasRenderingContext2D, view: View, angle: number) {
  const size = 1.25 * view.dpr;
  for (const point of LAND_POINTS) {
    const [x, y, z] = project(point, angle, view);
    const isBack = z < -0.05;
    context.fillStyle = isBack ? 'rgba(255,255,255,0.06)' : `rgba(226,226,232,${(0.38 + z * 0.55).toFixed(3)})`;
    context.fillRect(x, y, isBack ? size * 0.8 : size, isBack ? size * 0.8 : size);
  }
}

function updatePings(context: CanvasRenderingContext2D, view: View, angle: number, pings: Ping[], delta: number) {
  const random = LAND_POINTS[Math.floor(Math.random() * LAND_POINTS.length)];
  if (random && pings.length < MAX_PINGS && Math.random() < delta / 700) pings.push({ point: random, age: 0 });
  for (let index = pings.length - 1; index >= 0; index -= 1) {
    const ping = pings[index];
    if (!ping) continue;
    ping.age += delta / 1700;
    if (ping.age > 1) {
      pings.splice(index, 1);
      continue;
    }
    const [x, y, z] = project(ping.point, angle, view);
    if (z < 0.1) continue;
    const life = 1 - ping.age;
    context.fillStyle = `rgba(222,16,79,${life.toFixed(3)})`;
    context.beginPath();
    context.arc(x, y, 3 * view.dpr, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = `rgba(222,16,79,${(life * 0.7).toFixed(3)})`;
    context.lineWidth = 1.3 * view.dpr;
    context.beginPath();
    context.arc(x, y, (4 + ping.age * 20) * view.dpr, 0, Math.PI * 2);
    context.stroke();
  }
}

/** Pontos distribuídos na esfera (espiral de Fibonacci), filtrados por um mapa de "continentes". */
function buildLandPoints(): Point3[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: Point3[] = [];
  for (let index = 0; index < POINT_COUNT; index += 1) {
    const y = 1 - (index / (POINT_COUNT - 1)) * 2;
    const ringRadius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * index;
    const latitude = Math.asin(y);
    const longitude = Math.atan2(Math.sin(theta), Math.cos(theta));
    if (isLand(latitude, longitude) && Math.abs(latitude) < 1.3) points.push([Math.cos(theta) * ringRadius, y, Math.sin(theta) * ringRadius]);
  }
  return points;
}

function isLand(latitude: number, longitude: number): boolean {
  const noise =
    Math.sin(longitude * 2.1 + 1.3) * Math.cos(latitude * 2.6) +
    0.65 * Math.sin(longitude * 4.7 - latitude * 3.1) +
    0.45 * Math.cos(latitude * 6.3 + longitude * 1.7) +
    0.25 * Math.sin(longitude * 9.1 + latitude * 7.3);
  return noise > 0.22;
}
