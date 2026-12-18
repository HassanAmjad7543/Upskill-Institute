"use client";

import { useEffect, useRef } from "react";
import { gallerySection } from "@/content/gallery";
import { useMotionTier } from "@/hooks/useMotionTier";

/**
 * The 3D photo tunnel behind the gallery heading. three.js loads only when the section comes near the screen.
 * Cruises forward; hold the pointer down to speed up.
 * Motion off: the tunnel is drawn once and stays still. No WebGL: the ivory background stays.
 */
export function GalleryTunnel() {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tier = useMotionTier();

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!frame || !canvas || typeof IntersectionObserver === "undefined") return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    const still = tier === "none";
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        import("./tunnel-scene")
          .then(({ startTunnel }) =>
            startTunnel(frame, canvas, {
              ...gallerySection.tunnel,
              speed: still ? 0 : gallerySection.tunnel.speed,
              boost: still ? 0 : gallerySection.tunnel.boost,
            }),
          )
          .then((s) => {
            if (cancelled) s();
            else stop = s;
          })
          .catch(() => {
            // WebGL is unavailable or blocked: the section keeps its plain ivory background.
          });
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(frame);
    return () => {
      cancelled = true;
      io.disconnect();
      stop?.();
    };
  }, [tier]);

  return (
    <div ref={frameRef} className="gal-tunnel" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
