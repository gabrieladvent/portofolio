import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

/**
 * Menyambungkan Lenis ke GSAP ScrollTrigger: ScrollTrigger harus diberi tahu
 * setiap kali Lenis menggeser halaman, dan Lenis sebaiknya dikemudikan oleh
 * ticker GSAP agar keduanya memakai satu loop frame yang sama (tanpa ini, pin
 * dan scrub bisa tersendat atau meleset).
 *
 * Dipasang sebagai anak di dalam ReactLenis supaya `useLenis()` menemukan
 * instance-nya. Komponen ini tidak pernah dirender saat reduced-motion karena
 * cabang itu tidak merender ReactLenis sama sekali.
 */
function LenisGsapBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [lenis]);

  return null;
}

/**
 * Smooth scroll wrapper, tinyPod-style (Lenis).
 * Wraps the whole app so scrolling feels "heavy & smooth",
 * which is the foundation for every scroll-driven effect beneath it.
 *
 * Note: make sure `html { scroll-behavior }` is NOT set to `smooth`
 * in CSS, since it would conflict with Lenis.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  // Hijacked scrolling is exactly what `prefers-reduced-motion` is asking us
  // not to do, so hand control back to the browser in that case.
  if (reduceMotion) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1, // smaller = "heavier"/smoother (0–1)
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
