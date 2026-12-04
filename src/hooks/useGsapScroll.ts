import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { gsap, ScrollTrigger } from "../lib/gsap";

/**
 * Konteks yang diberikan ke callback setup: gsap + ScrollTrigger yang sudah
 * terdaftar, dan `self` — elemen scope (ref container) supaya selector/
 * `trigger` bisa dibatasi ke dalam komponen ini saja.
 */
export interface GsapScrollContext {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  self: HTMLElement;
}

/**
 * Satu pintu untuk semua animasi scroll-driven berbasis GSAP.
 *
 * Pasang ref yang dikembalikan ke elemen container. Saat mount, `setup`
 * dijalankan di dalam `gsap.context(scope)` sehingga setiap tween/ScrollTrigger
 * yang dibuat di dalamnya tercatat pada konteks itu — dan `ctx.revert()` saat
 * unmount membersihkan semuanya (membunuh ScrollTrigger, mengembalikan properti
 * inline). Ini pola yang mencegah kebocoran pin/transform saat pindah halaman.
 *
 * Saat `prefers-reduced-motion`, hook ini TIDAK menjalankan setup sama sekali:
 * konten tampil apa adanya, tanpa pin/scrub/parallax — sejalan dengan Lenis
 * yang juga menyerah pada kondisi itu (lihat SmoothScroll).
 *
 * `deps` mengikuti aturan useEffect: ubah untuk membangun ulang konteks ketika
 * sesuatu yang dipakai setup berubah. Biarkan kosong untuk sekali jalan.
 */
export function useGsapScroll<T extends HTMLElement = HTMLDivElement>(
  setup: (ctx: GsapScrollContext) => void,
  deps: unknown[] = [],
) {
  const ref = useRef<T>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const scope = ref.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      setup({ gsap, ScrollTrigger, self: scope });
    }, scope);

    // Layout bisa berubah setelah font/gambar masuk; refresh sekali supaya
    // posisi start/end ScrollTrigger dihitung dari tinggi yang benar.
    ScrollTrigger.refresh();

    return () => ctx.revert();
    // `setup` sengaja tidak dimasukkan ke deps: pemanggil menentukan kapan
    // konteks dibangun ulang lewat `deps`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion, ...deps]);

  return ref;
}
