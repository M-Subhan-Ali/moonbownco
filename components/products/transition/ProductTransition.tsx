"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Cross-route "break out of the card" product zoom.
 *
 * The provider lives in the root layout so its overlay survives navigation
 * (the route tree below it unmounts/remounts, but this does not). On a card
 * click we capture the image's screen rect + src, then run a FLIP zoom —
 * animating ONLY transform + opacity for GPU smoothness — that lifts the image
 * out of the card toward the camera with a subtle perspective tilt while the
 * background blurs. Once the destination product page has mounted, the overlay
 * cross-fades into it so the page reads as a continuation, not a fresh load.
 */

type Rect = { left: number; top: number; width: number; height: number };
export type ZoomPayload = { src: string; alt: string; slug: string; rect: Rect };

interface TransitionCtx {
  start: (payload: ZoomPayload) => void;
}

const Ctx = createContext<TransitionCtx | null>(null);

export function useProductTransition() {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error(
      "useProductTransition must be used within ProductTransitionProvider"
    );
  return ctx;
}

const MIN_ZOOM_MS = 520; // keep the zoom on screen at least this long

export function ProductTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [zoom, setZoom] = useState<ZoomPayload | null>(null);
  const [arrived, setArrived] = useState(false);
  const startedAt = useRef(0);

  const targetPath = zoom ? `/products/${zoom.slug}` : null;

  const start = useCallback(
    (payload: ZoomPayload) => {
      // No animation under reduced-motion or when there's no image to carry.
      if (reduce || !payload.src) {
        router.push(`/products/${payload.slug}`);
        return;
      }

      const reveal = () => {
        startedAt.current = Date.now();
        setArrived(false);
        setZoom(payload);
        router.push(`/products/${payload.slug}`);
      };

      // Only start the zoom once the image is fully decoded so it never
      // streams in mid-animation. currentSrc is normally already cached, so
      // this resolves instantly; a short timeout guards against any stall.
      const pre = new window.Image();
      pre.src = payload.src;
      let done = false;
      const fire = () => {
        if (done) return;
        done = true;
        reveal();
      };
      pre.decode().then(fire).catch(fire);
      window.setTimeout(fire, 300);
    },
    [reduce, router]
  );

  // When the destination route has mounted, let the zoom finish, then hand off.
  useEffect(() => {
    if (!zoom || pathname !== targetPath) return;
    const wait = Math.max(0, MIN_ZOOM_MS - (Date.now() - startedAt.current));
    const t = setTimeout(() => setArrived(true), wait);
    return () => clearTimeout(t);
  }, [zoom, pathname, targetPath]);

  // Safety net: never let the overlay linger if navigation is interrupted.
  useEffect(() => {
    if (!zoom) return;
    const t = setTimeout(() => setZoom(null), 4000);
    return () => clearTimeout(t);
  }, [zoom]);

  return (
    <Ctx.Provider value={{ start }}>
      {children}
      <AnimatePresence>
        {zoom && (
          <ZoomOverlay
            key="product-zoom"
            zoom={zoom}
            arrived={arrived}
            onDone={() => setZoom(null)}
          />
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

function ZoomOverlay({
  zoom,
  arrived,
  onDone,
}: {
  zoom: ZoomPayload;
  arrived: boolean;
  onDone: () => void;
}) {
  const [vp] = useState(() =>
    typeof window !== "undefined"
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 0, h: 0 }
  );

  if (!vp.w) return null;

  // Final resting frame: a large centered 4:5 image that nearly fills the
  // viewport, so the motion reads as flying INTO the product, not landing on a
  // small card. Sized to fit within both axes (image is object-cover, no bars).
  const ratio = 1.25; // height / width for a 4:5 portrait
  const targetW = Math.min(vp.w * 0.96, (vp.h * 0.94) / ratio);
  const targetH = targetW * ratio;
  const targetLeft = (vp.w - targetW) / 2;
  const targetTop = (vp.h - targetH) / 2;

  // FLIP: start transformed so the target box overlaps the source card exactly.
  const r = zoom.rect;
  const scaleStart = r.width / targetW;
  const dx = r.left + r.width / 2 - (targetLeft + targetW / 2);
  const dy = r.top + r.height / 2 - (targetTop + targetH / 2);

  return (
    <div
      className="fixed inset-0 z-[90] pointer-events-none"
      style={{ perspective: 1200 }}
      aria-hidden
    >
      {/* Blurred backdrop to focus attention on the product */}
      <motion.div
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: arrived ? 0 : 1 }}
        transition={{ duration: arrived ? 0.4 : 0.45, ease: "easeOut" }}
      />

      {/* The product image lifting out of the card */}
      <motion.div
        className="absolute overflow-hidden bg-bg shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
        style={{
          left: targetLeft,
          top: targetTop,
          width: targetW,
          height: targetH,
          transformStyle: "preserve-3d",
        }}
        initial={{ x: dx, y: dy, scale: scaleStart, rotateX: 12, opacity: 1 }}
        animate={
          arrived
            ? { x: 0, y: 0, scale: 1.6, rotateX: 0, opacity: 0 }
            : { x: 0, y: 0, scale: 1, rotateX: 0, opacity: 1 }
        }
        transition={
          arrived
            ? { duration: 0.55, ease: [0.4, 0, 0.2, 1] }
            : { type: "spring", stiffness: 110, damping: 19, mass: 0.6 }
        }
        onAnimationComplete={() => {
          if (arrived) onDone();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={zoom.src}
          alt={zoom.alt}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </motion.div>
    </div>
  );
}
