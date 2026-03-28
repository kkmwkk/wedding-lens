import { useEffect, useRef } from "react";
import { CATEGORY_LABELS, CATEGORY_COLORS } from "@/data/mockData";

/**
 * 5개 카테고리 레이더 차트 (Canvas 기반 커스텀 구현)
 * chart.js 없이 순수 Canvas로 구현 — 의존성 최소화
 */
export default function RadarChart({ scores, size = 280, showLabels = true }) {
  const canvasRef = useRef(null);

  const categories = ["meal", "parking", "cost", "ambiance", "access"];
  const values = categories.map((cat) => scores?.[`avg${cat.charAt(0).toUpperCase() + cat.slice(1)}Score`] ?? 0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const maxRadius = size * 0.36;
    const n = categories.length;
    const angleStep = (2 * Math.PI) / n;
    const startAngle = -Math.PI / 2;

    // Clear
    ctx.clearRect(0, 0, size, size);

    // Draw grid
    const gridLevels = 5;
    for (let level = 1; level <= gridLevels; level++) {
      const r = (level / gridLevels) * maxRadius;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const angle = startAngle + i * angleStep;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = level === gridLevels ? "rgba(212, 165, 116, 0.3)" : "rgba(226, 217, 208, 0.4)";
      ctx.lineWidth = level === gridLevels ? 1.5 : 0.5;
      ctx.stroke();

      // Level labels
      if (level % 2 === 0) {
        ctx.fillStyle = "rgba(157, 139, 120, 0.5)";
        ctx.font = "9px Inter, sans-serif";
        ctx.fillText(`${(level / gridLevels * 10).toFixed(0)}`, cx + 3, cy - r + 3);
      }
    }

    // Draw axis lines
    for (let i = 0; i < n; i++) {
      const angle = startAngle + i * angleStep;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + maxRadius * Math.cos(angle), cy + maxRadius * Math.sin(angle));
      ctx.strokeStyle = "rgba(226, 217, 208, 0.5)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Draw data polygon (filled)
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const idx = i % n;
      const angle = startAngle + idx * angleStep;
      const r = (values[idx] / 10) * maxRadius;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();

    // Gradient fill
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxRadius);
    gradient.addColorStop(0, "rgba(212, 165, 116, 0.15)");
    gradient.addColorStop(1, "rgba(212, 165, 116, 0.35)");
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = "rgba(196, 148, 95, 0.8)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw data points
    for (let i = 0; i < n; i++) {
      const angle = startAngle + i * angleStep;
      const r = (values[i] / 10) * maxRadius;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);

      // Point glow
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fillStyle = "rgba(196, 148, 95, 0.2)";
      ctx.fill();

      // Point
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = CATEGORY_COLORS[categories[i]];
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw labels
    if (showLabels) {
      for (let i = 0; i < n; i++) {
        const angle = startAngle + i * angleStep;
        const labelRadius = maxRadius + 28;
        const x = cx + labelRadius * Math.cos(angle);
        const y = cy + labelRadius * Math.sin(angle);

        ctx.fillStyle = "var(--color-text-primary, #1F1B17)";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(CATEGORY_LABELS[categories[i]], x, y - 7);

        ctx.fillStyle = CATEGORY_COLORS[categories[i]];
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.fillText(values[i].toFixed(1), x, y + 9);
      }
    }
  }, [scores, size, showLabels, values]);

  return (
    <div className="flex items-center justify-center">
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
      />
    </div>
  );
}
