"use client";

import React, { useEffect, useRef } from "react";

interface FieldNode {
  nx: number;
  ny: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  hue: "cyan" | "violet" | "sky";
  phase: number;
}

interface FloatingPoly {
  nx: number;
  ny: number;
  z: number;
  size: number;
  rotSpeed: number;
  sides: 4 | 6;
  hue: "cyan" | "violet";
}

export default function FullPageAntigravityBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: width * 0.5,
      y: height * 0.35,
      smoothX: width * 0.5,
      smoothY: height * 0.35,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    const count = width < 768 ? 48 : 95;
    const nodes: FieldNode[] = Array.from({ length: count }, (_, i) => ({
      nx: ((i * 73) % 1000) / 1000,
      ny: ((i * 197) % 1000) / 1000,
      z: 0.25 + ((i * 37) % 100) / 100,
      vx: (((i % 5) - 2) * 0.00008) || 0.00005,
      vy: ((((i + 2) % 5) - 2) * 0.00008) || -0.00005,
      size: 1.2 + (i % 4) * 0.55,
      hue: i % 3 === 0 ? "violet" : i % 2 === 0 ? "cyan" : "sky",
      phase: i * 0.6,
    }));

    const polys: FloatingPoly[] = [
      { nx: 0.12, ny: 0.22, z: 0.7, size: 22, rotSpeed: 0.18, sides: 6, hue: "cyan" },
      { nx: 0.88, ny: 0.72, z: 0.55, size: 28, rotSpeed: -0.14, sides: 4, hue: "violet" },
      { nx: 0.16, ny: 0.82, z: 0.85, size: 18, rotSpeed: 0.22, sides: 4, hue: "cyan" },
      { nx: 0.84, ny: 0.18, z: 0.6, size: 24, rotSpeed: -0.16, sides: 6, hue: "violet" },
    ];

    const start = performance.now();

    const draw = (now: number) => {
      if (width <= 0 || height <= 0) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const t = (now - start) * 0.001;
      const scrollY = window.scrollY || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - height);
      const scrollProgress = Math.min(1, Math.max(0, scrollY / docHeight));

      mouse.smoothX += (mouse.x - mouse.smoothX) * 0.08;
      mouse.smoothY += (mouse.y - mouse.smoothY) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const spotRadius = Math.max(280, Math.min(width, height) * 0.48);
      const spot = ctx.createRadialGradient(
        mouse.smoothX,
        mouse.smoothY,
        0,
        mouse.smoothX,
        mouse.smoothY,
        spotRadius
      );
      spot.addColorStop(0, mouse.active ? "rgba(0, 229, 255, 0.14)" : "rgba(54, 191, 250, 0.05)");
      spot.addColorStop(0.45, "rgba(120, 103, 255, 0.07)");
      spot.addColorStop(1, "rgba(5, 8, 22, 0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);

      for (const poly of polys) {
        const px = poly.nx * width + (mouse.smoothX - width * 0.5) * 0.03 * poly.z;
        const pyRaw =
          (poly.ny * height - scrollY * 0.18 * poly.z) % (height + 120);
        const py = pyRaw < -60 ? pyRaw + height + 120 : pyRaw;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * poly.rotSpeed + scrollProgress * Math.PI * 1.5);
        ctx.beginPath();
        for (let s = 0; s < poly.sides; s++) {
          const a = (s / poly.sides) * Math.PI * 2;
          const vx = Math.cos(a) * poly.size;
          const vy = Math.sin(a) * poly.size;
          if (s === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.strokeStyle =
          poly.hue === "violet"
            ? "rgba(120, 103, 255, 0.14)"
            : "rgba(54, 191, 250, 0.14)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      const screenNodes = nodes.map((n) => {
        n.nx = (n.nx + n.vx + 1) % 1;
        n.ny = (n.ny + n.vy + 1) % 1;

        const scrollShift = ((scrollY * 0.12 * n.z) % height) / height;
        const syNorm = (n.ny - scrollShift + 1) % 1;

        let x = n.nx * width;
        let y = syNorm * height;

        if (mouse.active) {
          const dx = x - mouse.smoothX;
          const dy = y - mouse.smoothY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = 240;
          if (dist < influence && dist > 1) {
            const force = ((influence - dist) / influence) * 34 * n.z;
            x += (dx / dist) * force;
            y += (dy / dist) * force;
          }
        }

        return { x, y, n };
      });

      const maxLinkDist = width < 768 ? 105 : 145;
      for (let i = 0; i < screenNodes.length; i++) {
        const a = screenNodes[i];

        if (mouse.active) {
          const mdx = a.x - mouse.smoothX;
          const mdy = a.y - mouse.smoothY;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 220) {
            const alpha = (1 - mdist / 220) * 0.48;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.smoothX, mouse.smoothY);
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < screenNodes.length; j++) {
          const b = screenNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxLinkDist) {
            const alpha = (1 - d / maxLinkDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.n.hue === "violet"
                ? `rgba(120, 103, 255, ${alpha.toFixed(3)})`
                : `rgba(54, 191, 250, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      for (const item of screenNodes) {
        const pulse = 0.7 + 0.3 * Math.sin(t * 1.8 + item.n.phase);
        const alpha = (0.34 + item.n.z * 0.36) * pulse;
        const r = Math.max(0.8, item.n.size * (0.85 + item.n.z * 0.45));

        ctx.beginPath();
        ctx.arc(item.x, item.y, r, 0, Math.PI * 2);
        ctx.fillStyle =
          item.n.hue === "violet"
            ? `rgba(120, 103, 255, ${alpha.toFixed(3)})`
            : item.n.hue === "cyan"
              ? `rgba(0, 229, 255, ${alpha.toFixed(3)})`
              : `rgba(54, 191, 250, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 w-full h-full"
    />
  );
}
