"use client";

import Link from "next/link";
import { useRef } from "react";
import { Unbounded } from "next/font/google";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import styles from "./CtaBand.module.css";

const wide = Unbounded({ subsets: ["latin"], weight: ["800"], display: "swap", variable: "--font-wide" });

// Pace taken from the reference: the rows travel ~0.45px sideways per 1px of page scroll.
// The band is about 1.8 screens of scrolling, so each row travels roughly +/-330px.
const TRAVEL = 330;

/* Three rows of oversized type that slide sideways, in turn, as the band scrolls past. */
const ROWS = [
    { text: "Got an idea?", tone: "accent", dir: 1 },
    { text: "Let’s make it", tone: "cream", dir: -1 },
    { text: "Matter.", tone: "accent", dir: 1 },
] as const;

function Row({ row, progress, still }: { row: (typeof ROWS)[number]; progress: ReturnType<typeof useSpring>; still: boolean }) {
    const x = useTransform(progress, [0, 1], [-TRAVEL * row.dir, TRAVEL * row.dir]);
    // enough repeats that the row always spans the screen, whichever way it is sliding
    const items = Array.from({ length: 8 }, (_, i) => (
        <span key={i} className={styles.word} aria-hidden={i > 0 ? true : undefined}>
            {row.text}
        </span>
    ));
    return (
        <div className={`${styles.row} ${row.tone === "cream" ? styles.cream : styles.accent}`}>
            <motion.div className={styles.track} style={still ? undefined : { x }}>
                {items}
            </motion.div>
        </div>
    );
}

export default function CtaBand() {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLElement | null>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.6 });

    return (
        <section ref={ref} data-bleed className={`${styles.band} ${wide.variable}`} aria-label="Start a project">
            <h2 className={styles.visuallyHidden}>Got an idea? Let&rsquo;s make it matter.</h2>
            <div className={styles.rows} aria-hidden="true">
                {ROWS.map((row) => (
                    <Row key={row.text} row={row} progress={progress} still={!!reduce} />
                ))}
            </div>

            <div className={styles.actions}>
                <Link href="/contact" className={styles.button}>
                    Start a project
                    <span className={styles.arrow} aria-hidden="true">↗</span>
                </Link>
                <a href="mailto:info@imsolutions.mobi" className={styles.mail}>
                    info@imsolutions.mobi <span aria-hidden="true">↗</span>
                </a>
            </div>
        </section>
    );
}
