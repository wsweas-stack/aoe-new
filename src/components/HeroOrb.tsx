import React, { useEffect, useRef } from 'react';

export default function HeroOrb() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;
    const root = getComputedStyle(document.documentElement);
    const color = root.getPropertyValue('--brand-primary').trim() || '#F45E08';
    const dark = root.getPropertyValue('--brand-secondary').trim() || '#172D46';
    const readHex = (hex) => {
      const clean = hex.replace('#', '').trim();
      return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
    };
    const rgb = readHex(color);
    const darkRgb = readHex(dark);
    let width = 0;
    let height = 0;
    let points = [];
    let raf = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let rotation = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const amount = window.innerWidth < 768 ? 175 : 420;
      points = Array.from({ length: amount }, (_, i) => {
        const y = 1 - (i / Math.max(1, amount - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const theta = Math.PI * (3 - Math.sqrt(5)) * i;
        return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius, size: 0.6 + ((i * 13) % 9) / 12 };
      });
    };
    const draw = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      context.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const sphereRadius = Math.min(width, height) * 0.37;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) rotation += 0.0017;
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      const glow = context.createRadialGradient(cx, cy, sphereRadius * 0.12, cx, cy, sphereRadius * 1.18);
      glow.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},.075)`);
      glow.addColorStop(.58, `rgba(${darkRgb[0]},${darkRgb[1]},${darkRgb[2]},.018)`);
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = glow;
      context.beginPath();
      context.arc(cx, cy, sphereRadius * 1.18, 0, Math.PI * 2);
      context.fill();
      const ry = rotation + pointerX * 0.22;
      const rx = pointerY * 0.18;
      const sinY = Math.sin(ry);
      const cosY = Math.cos(ry);
      const sinX = Math.sin(rx);
      const cosX = Math.cos(rx);
      const projected = points.map((point, index) => {
        const x1 = point.x * cosY - point.z * sinY;
        const z1 = point.x * sinY + point.z * cosY;
        const y1 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        const perspective = 1.8 / (1.8 - z2 * 0.42);
        return { x: cx + x1 * sphereRadius * perspective, y: cy + y1 * sphereRadius * perspective, z: z2, size: point.size * perspective, index };
      });
      projected.sort((a, b) => a.z - b.z);
      projected.forEach((p, index) => {
        const depth = (p.z + 1) / 2;
        const alpha = 0.18 + depth * 0.72;
        const c = index % 7 === 0 ? darkRgb : rgb;
        context.beginPath();
        context.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
        context.arc(p.x, p.y, Math.max(0.55, p.size * (0.7 + depth * 0.55)), 0, Math.PI * 2);
        context.fill();
      });
      // Hairline orbital curves add depth without a heavy 3D dependency.
      context.save();
      context.translate(cx, cy);
      context.rotate(-0.34 + pointerX * 0.08);
      context.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},.16)`;
      context.lineWidth = 0.8;
      context.beginPath();
      context.ellipse(0, 0, sphereRadius * 1.2, sphereRadius * 0.36, 0, 0, Math.PI * 2);
      context.stroke();
      context.rotate(0.8);
      context.strokeStyle = `rgba(${darkRgb[0]},${darkRgb[1]},${darkRgb[2]},.12)`;
      context.beginPath();
      context.ellipse(0, 0, sphereRadius * 1.16, sphereRadius * 0.28, 0, 0, Math.PI * 2);
      context.stroke();
      context.restore();
      if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const move = (event) => {
      const rect = canvas.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const leave = () => { targetX = 0; targetY = 0; };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (visible && !raf) raf = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !document.hidden) raf = requestAnimationFrame(draw);
      if (!visible) cancelAnimationFrame(raf);
    }, { threshold: 0.05 });
    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    canvas.addEventListener('pointermove', move, { passive: true });
    canvas.addEventListener('pointerleave', leave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={canvasRef} className="hero-orb" aria-hidden="true" />;
}

