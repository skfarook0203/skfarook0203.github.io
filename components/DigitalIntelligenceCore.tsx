"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { SPLINE_SCENE_URL } from "@/data/portfolio";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Node3D extends Point3D {
  phase: number;
  size: number;
  accent: "cyan" | "violet";
}

interface Particle3D extends Point3D {
  vx: number;
  vy: number;
  vz: number;
  alpha: number;
  radius: number;
}

interface Orbiter {
  radius: number;
  speed: number;
  angle: number;
  tiltX: number;
  tiltZ: number;
  size: number;
  color: string;
}

function rotatePoint(p: Point3D, rx: number, ry: number, rz = 0): Point3D {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  if (rz !== 0) {
    const cosZ = Math.cos(rz);
    const sinZ = Math.sin(rz);
    const x3 = x1 * cosZ - y2 * sinZ;
    const y3 = x1 * sinZ + y2 * cosZ;
    return { x: x3, y: y3, z: z2 };
  }

  return { x: x1, y: y2, z: z2 };
}

export default function DigitalIntelligenceCore() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (SPLINE_SCENE_URL) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const drag = {
      active: false,
      lastX: 0,
      lastY: 0,
      rotX: 0.18,
      rotY: 0,
      velX: 0,
      velY: 0.0035,
    };

    const pointer = {
      hoverX: 0,
      hoverY: 0,
      currentHoverX: 0,
      currentHoverY: 0,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.velX = 0;
      drag.velY = 0;
      container.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointer.hoverX = Math.max(-1, Math.min(1, nx));
      pointer.hoverY = Math.max(-1, Math.min(1, ny));

      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;

        const deltaY = dx * 0.0085;
        const deltaX = dy * 0.0085;
        drag.rotY += deltaY;
        drag.rotX += deltaX;
        drag.velY = deltaY;
        drag.velX = deltaX;
      }
    };

    const endDrag = (e: PointerEvent) => {
      if (!drag.active) return;
      drag.active = false;
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture already released
      }
    };

    const onPointerLeave = () => {
      pointer.hoverX = 0;
      pointer.hoverY = 0;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", endDrag);
    container.addEventListener("pointercancel", endDrag);
    container.addEventListener("pointerleave", onPointerLeave);

    const nodeCount = 52;
    const nodes: Node3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        phase: i * 0.45,
        size: i % 5 === 0 ? 3.3 : 2.1,
        accent: i % 4 === 0 ? "violet" : "cyan",
      });
    }

    const edges: Array<[number, number]> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.68) {
          edges.push([i, j]);
        }
      }
    }

    const particles: Particle3D[] = Array.from({ length: 40 }, (_, i) => {
      const angle = (i / 40) * Math.PI * 2;
      const dist = 1.25 + (i % 7) * 0.14;
      return {
        x: Math.cos(angle) * dist,
        y: (((i * 19) % 100) / 100 - 0.5) * 2.1,
        z: Math.sin(angle) * dist,
        vx: ((i % 3) - 1) * 0.0007,
        vy: (((i + 1) % 3) - 1) * 0.0009,
        vz: (((i + 2) % 3) - 1) * 0.0007,
        alpha: 0.25 + (i % 5) * 0.12,
        radius: 1.1 + (i % 3) * 0.7,
      };
    });

    const orbiters: Orbiter[] = [
      {
        radius: 1.38,
        speed: 0.35,
        angle: 0.4,
        tiltX: 0.55,
        tiltZ: 0.25,
        size: 8,
        color: "#00E5FF",
      },
      {
        radius: 1.56,
        speed: -0.24,
        angle: 2.6,
        tiltX: -0.7,
        tiltZ: 0.45,
        size: 7,
        color: "#7867FF",
      },
      {
        radius: 1.46,
        speed: 0.28,
        angle: 4.5,
        tiltX: 0.2,
        tiltZ: -0.65,
        size: 6,
        color: "#36BFFA",
      },
    ];

    const startTime = performance.now();

    const drawOrbitalRing = (
      cx: number,
      cy: number,
      coreRadius: number,
      ringRadiusFactor: number,
      tiltX: number,
      tiltY: number,
      tiltZ: number,
      strokeStyle: string,
      lineWidth: number
    ) => {
      const perspective = (z: number) =>
        Math.max(0.15, 620 / Math.max(120, 620 - z));
      const segments = 84;
      const r = Math.max(1, coreRadius * ringRadiusFactor);
      ctx.beginPath();
      for (let s = 0; s <= segments; s++) {
        const a = (s / segments) * Math.PI * 2;
        const p = rotatePoint(
          { x: Math.cos(a) * r, y: 0, z: Math.sin(a) * r },
          tiltX,
          tiltY,
          tiltZ
        );
        const persp = perspective(p.z);
        const sx = cx + p.x * persp;
        const sy = cy + p.y * persp;
        if (s === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const render = (now: number) => {
      if (width <= 0 || height <= 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      pointer.currentHoverX += (pointer.hoverX - pointer.currentHoverX) * 0.06;
      pointer.currentHoverY += (pointer.hoverY - pointer.currentHoverY) * 0.06;

      if (!drag.active) {
        drag.rotY += drag.velY;
        drag.rotX += drag.velX;
        drag.velX *= 0.94;
        drag.velY = drag.velY * 0.95 + 0.0032 * 0.05;
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const coreRadius = Math.max(40, Math.min(width, height) * 0.285);
      const getPersp = (z: number) =>
        Math.max(0.15, 620 / Math.max(120, 620 - z));

      const totalRotY = drag.rotY + pointer.currentHoverX * 0.22;
      const totalRotX = drag.rotX - pointer.currentHoverY * 0.18;

      const ambientGlow = ctx.createRadialGradient(
        cx - coreRadius * 0.18,
        cy - coreRadius * 0.15,
        coreRadius * 0.15,
        cx,
        cy,
        coreRadius * 1.95
      );
      ambientGlow.addColorStop(0, "rgba(0, 229, 255, 0.18)");
      ambientGlow.addColorStop(0.45, "rgba(120, 103, 255, 0.11)");
      ambientGlow.addColorStop(1, "rgba(5, 8, 22, 0)");
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        const rp = rotatePoint(
          {
            x: p.x * coreRadius,
            y: p.y * coreRadius,
            z: p.z * coreRadius,
          },
          totalRotX * 0.45,
          totalRotY * 0.45 + t * 0.05
        );
        const persp = getPersp(rp.z);
        const sx = cx + rp.x * persp;
        const sy = cy + rp.y * persp;
        const depthAlpha = Math.max(
          0.12,
          Math.min(0.85, (rp.z / coreRadius + 1.5) * 0.35)
        );
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.5, p.radius * persp), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(54, 191, 250, ${(p.alpha * depthAlpha).toFixed(3)})`;
        ctx.fill();
      }

      drawOrbitalRing(
        cx,
        cy,
        coreRadius,
        1.36,
        0.52 + totalRotX * 0.35,
        totalRotY * 0.6 + t * 0.14,
        0.24,
        "rgba(54, 191, 250, 0.3)",
        1.15
      );
      drawOrbitalRing(
        cx,
        cy,
        coreRadius,
        1.56,
        -0.68 + totalRotX * 0.25,
        totalRotY * 0.45 - t * 0.12,
        0.42,
        "rgba(120, 103, 255, 0.26)",
        1.0
      );
      drawOrbitalRing(
        cx,
        cy,
        coreRadius,
        1.22,
        1.12 + totalRotX * 0.5,
        totalRotY * 0.7 + t * 0.2,
        -0.38,
        "rgba(0, 229, 255, 0.22)",
        0.95
      );

      const sphereGrad = ctx.createRadialGradient(
        cx - coreRadius * 0.32,
        cy - coreRadius * 0.32,
        coreRadius * 0.08,
        cx,
        cy,
        coreRadius
      );
      sphereGrad.addColorStop(0, "rgba(54, 191, 250, 0.22)");
      sphereGrad.addColorStop(0.5, "rgba(16, 26, 48, 0.72)");
      sphereGrad.addColorStop(0.85, "rgba(10, 16, 35, 0.88)");
      sphereGrad.addColorStop(1, "rgba(120, 103, 255, 0.34)");

      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 229, 255, 0.34)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      const projected = nodes.map((n) => {
        const rp = rotatePoint(
          {
            x: n.x * coreRadius * 0.94,
            y: n.y * coreRadius * 0.94,
            z: n.z * coreRadius * 0.94,
          },
          totalRotX,
          totalRotY
        );
        const persp = getPersp(rp.z);
        return {
          sx: cx + rp.x * persp,
          sy: cy + rp.y * persp,
          z: rp.z,
          perspective: persp,
          node: n,
        };
      });

      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const depth = Math.max(0.08, Math.min(0.65, (avgZ / coreRadius + 1) * 0.32));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle =
          a.node.accent === "violet"
            ? `rgba(120, 103, 255, ${(depth * 0.85).toFixed(3)})`
            : `rgba(54, 191, 250, ${depth.toFixed(3)})`;
        ctx.lineWidth = avgZ > 0 ? 1.05 : 0.6;
        ctx.stroke();
      }

      const sortedNodes = [...projected].sort((a, b) => a.z - b.z);
      for (const item of sortedNodes) {
        const front = item.z > 0;
        const pulse = 0.72 + 0.28 * Math.sin(t * 2.2 + item.node.phase);
        const alpha = (front ? 0.92 : 0.3) * pulse;
        const radius = Math.max(
          0.6,
          item.node.size * item.perspective * (front ? 1 : 0.78)
        );

        if (front) {
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, radius * 2.6, 0, Math.PI * 2);
          ctx.fillStyle =
            item.node.accent === "violet"
              ? `rgba(120, 103, 255, ${(alpha * 0.24).toFixed(3)})`
              : `rgba(0, 229, 255, ${(alpha * 0.25).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          item.node.accent === "violet"
            ? `rgba(167, 139, 250, ${alpha.toFixed(3)})`
            : `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      for (const orb of orbiters) {
        const a = orb.angle + t * orb.speed;
        const r = coreRadius * orb.radius;
        const op = rotatePoint(
          { x: Math.cos(a) * r, y: 0, z: Math.sin(a) * r },
          orb.tiltX + totalRotX * 0.4,
          totalRotY * 0.5 + t * 0.12,
          orb.tiltZ
        );
        const persp = getPersp(op.z);
        const sx = cx + op.x * persp;
        const sy = cy + op.y * persp;
        const s = Math.max(1, orb.size * persp);

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(t * 0.9 + orb.angle);
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.75, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.75, 0);
        ctx.closePath();
        ctx.fillStyle = "rgba(10, 16, 35, 0.9)";
        ctx.fill();
        ctx.strokeStyle = orb.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", endDrag);
      container.removeEventListener("pointercancel", endDrag);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Digital Intelligence Core interactive 360-degree 3D planet"
      className="relative w-full h-[360px] sm:h-[430px] lg:h-[520px] flex items-center justify-center select-none touch-none"
    >
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(54,191,250,0.12)_0%,rgba(120,103,255,0.06)_45%,transparent_72%)] blur-2xl" />

      {SPLINE_SCENE_URL ? (
        <div className="relative z-10 w-full h-full">
          <Spline scene={SPLINE_SCENE_URL} />
        </div>
      ) : (
        <>
          <canvas
            ref={canvasRef}
            className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
          />
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-[#050816]/75 border border-[#36BFFA]/20 text-[10px] font-mono tracking-[0.16em] uppercase text-[#A4B1C7]/80">
            Click &amp; Drag 360°
          </span>
        </>
      )}
    </div>
  );
}
