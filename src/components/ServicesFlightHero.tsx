'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import styles from './ServicesFlightHero.module.css';

/* ----------------------------------------------------------------
   Services hero — scroll-driven "flight" through a 3D space.
   The section is pinned while you scroll; the camera moves forward,
   photos placed left and right at increasing depth fly past, service
   titles appear in the centre, value notes appear at the bottom, and
   an enquiry message arrives at the end.
   ---------------------------------------------------------------- */

export type FlightMark = { kicker: string; title: string; text: string };
export type FlightValue = { title: string; text: string };

type Props = {
    images: { src: string; alt: string }[];
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    marks: FlightMark[]; // up to 4, shown in the centre
    values: FlightValue[]; // up to 4, shown at the bottom
};

const CAM = 32800; // how far (px) the camera travels through the scene

// Where each photo sits in 3D space, and when (0–1 of the scroll) it is visible
const PLANES = [
    { x: -42, y: -15, z: -2600, ry: 24, rx: -4, s: 1.3, from: 0, to: 0.124 },
    { x: 40, y: 16, z: -4200, ry: -27, rx: 4, s: 1.08, from: 0, to: 0.173 },
    { x: -38, y: 14, z: -6400, ry: 26, rx: 3, s: 1.06, from: 0, to: 0.24 },
    { x: 36, y: -14, z: -8300, ry: -22, rx: -4, s: 1.14, from: 0.053, to: 0.298 },
    { x: -44, y: 17, z: -10600, ry: 28, rx: 4, s: 1.24, from: 0.123, to: 0.368 },
    { x: 33, y: -17, z: -12400, ry: -24, rx: 3, s: 0.94, from: 0.178, to: 0.423 },
    { x: -46, y: -16, z: -14600, ry: 22, rx: -3, s: 0.92, from: 0.245, to: 0.49 },
    { x: 35, y: 15, z: -16400, ry: -25, rx: 3, s: 1.02, from: 0.3, to: 0.545 },
    { x: -36, y: -18, z: -18600, ry: 27, rx: 4, s: 1.28, from: 0.367, to: 0.612 },
    { x: 31, y: 13, z: -20400, ry: -26, rx: 2, s: 0.9, from: 0.422, to: 0.667 },
    { x: -43, y: 18, z: -22600, ry: 29, rx: 3, s: 1.16, from: 0.489, to: 0.734 },
    { x: 38, y: -15, z: -24400, ry: -28, rx: -4, s: 0.96, from: 0.544, to: 0.789 },
    { x: -33, y: -13, z: -26200, ry: 20, rx: 3, s: 0.88, from: 0.599, to: 0.844 },
    { x: 37, y: 17, z: -28000, ry: -29, rx: 4, s: 1.34, from: 0.654, to: 0.899 },
    { x: -40, y: 12, z: -29800, ry: 25, rx: -3, s: 1.0, from: 0.709, to: 0.95 },
];

const MARKS = [
    { z: -5400, from: 0.075, to: 0.187 },
    { z: -11400, from: 0.258, to: 0.37 },
    { z: -17400, from: 0.44, to: 0.552 },
    { z: -23400, from: 0.623, to: 0.735 },
];

const VALUES = [
    { side: 'l', from: 0.18, to: 0.28 },
    { side: 'r', from: 0.37, to: 0.47 },
    { side: 'l', from: 0.55, to: 0.65 },
    { side: 'r', from: 0.72, to: 0.82 },
];

const CLOSE = { z: -32800, from: 0.915, to: 1 };

/** opacity curve: fade in over `a`, hold, fade out from `b` (fractions of the from→to window) */
function useWindowOpacity(p: MotionValue<number>, from: number, to: number, a: number, b: number, endHold = false) {
    const span = to - from;
    return useTransform(
        p,
        [from, from + span * a, from + span * b, to],
        [0, 1, 1, endHold ? 1 : 0],
    );
}

function Plane({ p, cfg, src, alt }: { p: MotionValue<number>; cfg: (typeof PLANES)[number]; src: string; alt: string }) {
    const opacity = useWindowOpacity(p, cfg.from, cfg.to, 0.3, 0.84);
    return (
        <motion.figure
            className={styles.plane}
            style={{
                opacity,
                transform: `translate3d(calc(-50% + ${cfg.x}vw), calc(-50% + ${cfg.y}vh), ${cfg.z}px) rotateY(${cfg.ry}deg) rotateX(${cfg.rx}deg) scale(${cfg.s})`,
            }}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} loading="eager" decoding="async" draggable={false} />
        </motion.figure>
    );
}

function Mark({ p, cfg, mark }: { p: MotionValue<number>; cfg: (typeof MARKS)[number]; mark: FlightMark }) {
    const opacity = useWindowOpacity(p, cfg.from, cfg.to, 0.34, 0.78);
    return (
        <motion.div
            className={styles.mark}
            style={{ opacity, transform: `translate3d(-50%, -50%, ${cfg.z}px)` }}
        >
            <p className={styles.kicker}>{mark.kicker}</p>
            <h2 className={styles.big}>{mark.title}</h2>
            <p className={styles.copy}>{mark.text}</p>
        </motion.div>
    );
}

function Value({ p, cfg, value, index }: { p: MotionValue<number>; cfg: (typeof VALUES)[number]; value: FlightValue; index: number }) {
    const span = cfg.to - cfg.from;
    const keys = [cfg.from, cfg.from + span * 0.22, cfg.from + span * 0.74, cfg.to];
    const opacity = useTransform(p, keys, [0, 1, 1, 0]);
    const y = useTransform(p, keys, [26, 0, 0, -22]);
    return (
        <motion.div
            className={`${styles.val} ${cfg.side === 'l' ? styles.valLeft : styles.valRight}`}
            style={{ opacity, y }}
        >
            <span className={styles.valNum}>{String(index + 1).padStart(2, '0')}</span>
            <p className={styles.valTitle}>{value.title}</p>
            <p className={styles.valText}>{value.text}</p>
        </motion.div>
    );
}

export default function ServicesFlightHero({
    images,
    eyebrow,
    title,
    titleAccent,
    description,
    ctaLabel,
    ctaHref,
    marks,
    values,
}: Props) {
    const prefersReducedMotion = useReducedMotion();
    const ref = useRef<HTMLElement | null>(null);
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

    const worldZ = useTransform(p, [0, 1], [0, CAM]);
    const worldTransform = useTransform(worldZ, (z) => `translateZ(${z}px)`);
    const groundOpacity = useTransform(p, [0, 0.05, 0.09], [0.13, 0.13, 0]);
    const openKeys = [0, 0.043, 0.07];
    const openOpacity = useTransform(p, openKeys, [1, 1, 0]);
    const openY = useTransform(p, openKeys, [0, 0, -44]);
    const closeOpacity = useWindowOpacity(p, CLOSE.from, CLOSE.to, 0.4, 1, true);
    const railScale = useTransform(p, [0, 1], [0, 1]);

    const openBlock = (
        <>
            <p className={styles.kicker}>{eyebrow}</p>
            <h1 className={`${styles.big} ${styles.bigOpen}`}>
                {title} <span className={styles.accent}>{titleAccent}</span>
            </h1>
            <p className={styles.openCopy}>{description}</p>
            <div className={styles.actions}>
                <Link href={ctaHref} className={styles.btn}>
                    {ctaLabel} <span aria-hidden="true">→</span>
                </Link>
                <Link href="/contact" className={`${styles.btn} ${styles.btnGhost}`}>
                    Get in touch
                </Link>
            </div>
        </>
    );

    // Reduced motion: a still, dark banner with the same opening text
    if (prefersReducedMotion) {
        return (
            <section data-bleed className={`${styles.flight} ${styles.flightStatic}`}>
                <div className={styles.stick}>
                    <div className={styles.open}>{openBlock}</div>
                </div>
            </section>
        );
    }

    return (
        <section ref={ref} data-bleed className={styles.flight} aria-label={`${title} ${titleAccent}`}>
            <div className={styles.stick}>
                <motion.div className={styles.ground} style={{ opacity: groundOpacity }} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={images[0]?.src} alt="" />
                </motion.div>

                <motion.div className={styles.world} style={{ transform: worldTransform }}>
                    {PLANES.map((cfg, i) => {
                        const img = images[i % images.length];
                        return <Plane key={i} p={p} cfg={cfg} src={img.src} alt={img.alt} />;
                    })}
                    {marks.slice(0, MARKS.length).map((mark, i) => (
                        <Mark key={mark.title} p={p} cfg={MARKS[i]} mark={mark} />
                    ))}
                    <motion.div
                        className={styles.close}
                        style={{ opacity: closeOpacity, transform: `translate3d(-50%, -50%, ${CLOSE.z}px)` }}
                    >
                        <p className={styles.kicker}>Like what you see?</p>
                        <h2 className={`${styles.big} ${styles.bigClose}`}>
                            Let&apos;s build
                            <br />
                            your brand.
                        </h2>
                        <div className={`${styles.actions} ${styles.actionsCenter}`}>
                            <Link href="/contact" className={styles.btn}>
                                Start a project <span aria-hidden="true">→</span>
                            </Link>
                            <a href="tel:+918880564488" className={`${styles.btn} ${styles.btnGhost}`}>
                                +91 888 056 4488
                            </a>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div className={styles.open} style={{ opacity: openOpacity, y: openY }}>
                    {openBlock}
                </motion.div>

                {values.slice(0, VALUES.length).map((v, i) => (
                    <Value key={v.title} p={p} cfg={VALUES[i]} value={v} index={i} />
                ))}

                <div className={styles.vignette} aria-hidden="true" />
                <div className={styles.rail} aria-hidden="true">
                    <motion.span className={styles.railFill} style={{ scaleY: railScale }} />
                </div>
                <span className={styles.hint} aria-hidden="true">Scroll to explore</span>
            </div>
        </section>
    );
}
