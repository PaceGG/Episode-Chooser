export function generateStopwatchIconDataUrl(
  size: number,
  maskable = false,
): string {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * (maskable ? 0.3 : 0.34);

  ctx.lineWidth = size * (maskable ? 0.05 : 0.055);
  ctx.strokeStyle = "#3b82f6";
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#60a5fa";
  ctx.lineWidth = size * (maskable ? 0.03 : 0.035);
  ctx.lineCap = "round";
  const tickR0 = radius * 0.72;
  const tickR1 = radius * 0.92;

  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((angle) => {
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * tickR0, cy + Math.sin(angle) * tickR0);
    ctx.lineTo(cx + Math.cos(angle) * tickR1, cy + Math.sin(angle) * tickR1);
    ctx.stroke();
  });

  const handAngle = -Math.PI / 3;
  ctx.strokeStyle = "#f5f5f7";
  ctx.lineWidth = size * (maskable ? 0.04 : 0.045);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(
    cx + Math.cos(handAngle) * radius * 0.72,
    cy + Math.sin(handAngle) * radius * 0.72,
  );
  ctx.stroke();

  ctx.fillStyle = "#f5f5f7";
  ctx.beginPath();
  ctx.arc(cx, cy, size * (maskable ? 0.03 : 0.035), 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL("image/png");
}
