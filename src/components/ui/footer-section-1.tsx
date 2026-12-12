"use client"

import { SocialCloud } from "@/components/ui/footer-section-1-utils/social-cloud"
import { Signature } from "@/components/ui/hexui-footer-4"
import { motion } from "motion/react"
import type { Variants } from "motion/react"

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "mailto:fachriangga@example.com" },
]

export default function Footer1({ signatureKey = 0 }: { signatureKey?: number }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 22,
      },
    },
  }

  return (
    <footer className="sticky bottom-0 z-0 w-full overflow-hidden border-t border-[#f6f4f0]/10 bg-[#171412] py-12 text-[#f6f4f0]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -40px 0px" }}
        variants={containerVariants}
        className="mx-auto mb-10 flex max-w-[1440px] flex-col items-center gap-8 px-4 sm:px-6 lg:px-10"
      >
        {/* Signature Brand Mark */}
        <motion.a
          href="#top"
          aria-label="Fachri Angga"
          variants={itemVariants}
          className="inline-flex max-w-full items-center justify-center overflow-visible"
        >
          <Signature
            key={signatureKey}
            text="Fachri Angga"
            fontSize={18}
            color="#ff4829"
            inView={false}
            className="h-12 w-auto max-w-full overflow-visible"
          />
        </motion.a>

        {/* Navigation Links */}
        <motion.nav
          aria-label="Footer"
          variants={itemVariants}
          className="relative z-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold tracking-[0.06em] uppercase"
        >
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              className="group relative px-2.5 py-1.5"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="relative z-10 text-[#f6f4f0]/80 transition-colors duration-200 group-hover:text-[#f6f4f0]">
                {item.label}
              </span>
              <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#ff4829] transition-transform duration-300 group-hover:scale-x-100" />
            </motion.a>
          ))}
        </motion.nav>

        {/* Social Media Icons */}
        <motion.div variants={itemVariants}>
          <SocialCloud />
        </motion.div>
      </motion.div>

      {/* Animated Diagonal Divider */}
      <div
        aria-hidden="true"
        className="footer-stripes h-10 w-full border-y border-[#f6f4f0]/10 text-[#f6f4f0]/20"
      />
      <style>{`
        .footer-stripes {
          background-image: repeating-linear-gradient(
            315deg,
            currentColor 0,
            currentColor 1px,
            transparent 0,
            transparent 50%
          );
          background-size: 12px 12px;
          animation: footer-stripes-move 1.2s linear infinite;
        }
        @keyframes footer-stripes-move {
          from { background-position: 0 0; }
          to { background-position: 17px 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-stripes { animation: none; }
        }
      `}</style>

      {/* Copyright */}
      <motion.div
        className="mx-auto mt-8 max-w-[1440px] px-4 text-center text-xs tracking-[0.08em] text-[#f6f4f0]/60 uppercase"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={itemVariants}
      >
        <p>&copy; {new Date().getFullYear()} Fachri Angga Pratama. All rights reserved.</p>
      </motion.div>
    </footer>
  )
}
