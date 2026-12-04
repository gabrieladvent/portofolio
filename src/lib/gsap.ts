import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Satu-satunya tempat GSAP di-setup. Impor `gsap`/`ScrollTrigger` dari sini,
 * jangan langsung dari "gsap", supaya plugin dijamin sudah terdaftar.
 *
 * `registerPlugin` aman dipanggil berulang (GSAP mengabaikan plugin yang sudah
 * terdaftar), jadi evaluasi ulang modul mis. saat HMR tidak jadi masalah.
 */
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
