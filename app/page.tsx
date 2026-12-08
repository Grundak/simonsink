"use client";
import { useLang } from "./components/LanguageContext";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const { lang } = useLang();
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeInOut" }}
      className="flex flex-col items-center justify-center text-center py-8 dark:bg-black"
      style={{ overflow: "hidden" }}
    >
      <h1
        className="font-bold text-6xl mb-2 uppercase mt-18"
        style={{ fontFamily: "Copperplate, sans-serif" }}
      >
        Simon's Ink
      </h1>
      <h2 className="text-2xl mb-4 mt-6">
        {lang === "EN"
          ? "I make tattoos so that even your mum likes them too"
          : "Tetování dělám tak, aby se líbila i tvojí mámě"}
      </h2>
      <div className="mb-8 mt-8">
        <a
          href="https://simons-ink.reservio.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full bg-black px-6 py-3 text-base font-semibold text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
        >
          {lang === "EN" ? "Book here" : "Objednej se"}
        </a>
      </div>
      <div className="flex gap-6 justify-center items-center text-2xl mb-8 my-8">
        <a
          href="tel:+420735963200"
          aria-label="Phone"
          className="hover:text-gray-400"
        >
          <i className="fa-solid fa-phone fa-xl"></i>
        </a>
        <a
          href="https://www.instagram.com/simons.ink/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="hover:text-gray-400"
        >
          <i className="fa-brands fa-instagram fa-xl"></i>
        </a>
        <a
          href="https://www.facebook.com/sten.harvey.52/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="hover:text-gray-400"
        >
          <i className="fa-brands fa-facebook fa-xl"></i>
        </a>
        <a
          href="https://www.tiktok.com/@simons.ink"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="hover:text-gray-400"
        >
          <i className="fa-brands fa-tiktok fa-xl"></i>
        </a>
      </div>
      <h2 className="text-2xl mb-4 mt-6">
        {lang === "EN" ? (
          <>
            I tattoo in{" "}
            <a
              href="https://share.google/r4g4awkU7eNwKmf5s"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:text-gray-400"
            >
              Tattoo Gallery Brno
            </a>
            .
          </>
        ) : (
          <>
            Tetuji v{" "}
            <a
              href="https://share.google/r4g4awkU7eNwKmf5s"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:text-gray-400"
            >
              Tattoo Gallery Brno
            </a>
            .
          </>
        )}
      </h2>

      <div className="mt-12 flex justify-center">
        <Link
          href="/gallery"
          className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full bg-black px-6 py-3 text-base font-semibold text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          aria-label={lang === "EN" ? "Go to gallery" : "Přejít do galerie"}
        >
          {lang === "EN" ? "Gallery" : "Galerie"}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.section>
  );
}
