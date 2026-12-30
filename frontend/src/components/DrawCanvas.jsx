import { useEffect, useRef } from "react";

const SIZE = 280; // canvas pixels
const BRUSH = 20; // stroke width in canvas pixels

// MNIST digits are WHITE on BLACK, so we draw exactly that.
export function clearCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

export function canvasToBlob(canvas) {
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("Could not read the drawing.")),
      "image/png",
    ),
  );
}

// The parent owns the <canvas> element (via canvasRef) so it can clear it and export it.
// This component only handles drawing. Pointer events cover mouse, touch and pen with one code path.
export default function DrawCanvas({ canvasRef, onInk }) {
  const drawing = useRef(false);
  const last = useRef(null);

  useEffect(() => {
    clearCanvas(canvasRef.current);
  }, [canvasRef]);

  // The canvas is scaled by CSS, so convert screen coordinates to canvas pixels.
  function point(event) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) * canvas.width) / rect.width,
      y: ((event.clientY - rect.top) * canvas.height) / rect.height,
    };
  }

  function start(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    const canvas = canvasRef.current;
    canvas.setPointerCapture(event.pointerId);
    drawing.current = true;
    last.current = point(event);

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(last.current.x, last.current.y, BRUSH / 2, 0, Math.PI * 2); // a tap leaves a dot
    ctx.fill();
    onInk();
  }

  function move(event) {
    if (!drawing.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const p = point(event);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = BRUSH;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  }

  function end() {
    drawing.current = false;
    last.current = null;
  }

  return (
    <canvas
      ref={canvasRef}
      id="draw-canvas"
      width={SIZE}
      height={SIZE}
      aria-label="Drawing area: draw one digit with your mouse or finger"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
    />
  );
}
