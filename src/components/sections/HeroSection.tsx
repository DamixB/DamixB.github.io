"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { personalInfo } from "@/lib/data";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[82vh] flex-col justify-center overflow-hidden"
    >
      {/* Ambient gradient orbs */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full blur-[140px]"
        style={{
          background: "linear-gradient(135deg, var(--accent-blue), #5E5CE6)",
          opacity: "var(--orb-opacity)",
          animation: "orbFloat 20s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full blur-[140px]"
        style={{
          background: "linear-gradient(135deg, var(--accent-purple), #FF6482)",
          opacity: "var(--orb-opacity)",
          animation: "orbFloat 25s ease-in-out infinite reverse",
        }}
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background: "linear-gradient(135deg, var(--status-green), var(--accent-blue))",
          opacity: "calc(var(--orb-opacity) * 0.5)",
          animation: "orbFloat 30s ease-in-out infinite",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-20">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="glass-pill">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{
                  background: "var(--status-green)",
                  animation: "glassPulse 2s ease-in-out infinite",
                }}
              />
              DamixB · Aplikacje i projekty
            </span>
          </motion.div>

          <motion.h1
            className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
            variants={fadeInUp}
          >
            <span className="text-subtle-gradient">Aplikacje, </span>
            <span className="text-apple-gradient">narzędzia</span>
            <br />
            <span className="text-subtle-gradient">i strony WWW.</span>
          </motion.h1>

          <motion.p
            className="mb-10 max-w-2xl text-lg leading-relaxed sm:text-xl color-secondary"
            variants={fadeInUp}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div className="flex flex-wrap items-center gap-4" variants={fadeInUp}>
            <Link
              href="/#projects"
              className="glass-button glass-button-primary h-12 px-8 font-medium"
            >
              Przeglądaj projekty
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>

            <Link
              href="/#contact"
              className="glass-button h-12 px-6 font-medium"
            >
              Kontakt
            </Link>

            <div className="flex items-center gap-3 ml-1">
              {personalInfo.socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-button h-12 w-12 !gap-0 !px-0"
                  aria-label={`Przejdź do ${link.platform}`}
                  title={link.platform}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
