"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./WhyIMSolutions.module.css";

const PILLARS = [
    {
        title: "Create meaningful work.",
        text: "Ideas with a reason to exist, crafted so people remember them.",
    },
    {
        title: "Deliver measurable growth.",
        text: "Every campaign tied to numbers you can track and act on.",
    },
    {
        title: "Build enduring brands.",
        text: "Consistency across every channel that compounds year after year.",
    },
];

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

export default function WhyIMSolutions() {
    const reduce = useReducedMotion();
    const viewport = { once: true, amount: 0.25 as const };
    const anim = reduce
        ? {}
        : { initial: "hidden", whileInView: "visible", viewport, variants: stagger };

    return (
        <section className={styles.section} aria-labelledby="why-heading">
            <div className={styles.panel} data-gsap="expand">
                <span className={styles.glow} aria-hidden="true" />

                <div className={styles.top}>
                    <motion.div className={styles.content} {...anim}>
                        <motion.span variants={fadeUp} className={styles.label}>
                            Why IM Solutions
                        </motion.span>
                        <motion.h2 variants={fadeUp} id="why-heading" className={styles.heading}>
                            Designed for businesses that <em>think long term.</em>
                        </motion.h2>
                        <motion.p variants={fadeUp} className={styles.paragraph}>
                            Every engagement combines strategic thinking, exceptional design, measurable
                            marketing and emerging technology into one integrated system.
                        </motion.p>
                        <motion.p variants={fadeUp} className={styles.paragraph}>
                            Whether we&rsquo;re building a new brand or transforming an established one,
                            our focus stays the same.
                        </motion.p>
                    </motion.div>

                    <motion.figure
                        className={styles.visual}
                        initial={reduce ? undefined : { opacity: 0, scale: 0.94, y: 30 }}
                        whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                        viewport={viewport}
                        transition={{ duration: 0.9, ease }}
                    >
                        <img
                            src="/image%20snew/11.jpeg"
                            alt="A glass cube lit with points of light, representing an integrated brand system"
                            className={styles.image}
                            loading="lazy"
                        />
                        <figcaption className={styles.caption}>
                            <span>Strategy</span>
                            <span>Design</span>
                            <span>Marketing</span>
                            <span>Technology</span>
                        </figcaption>
                    </motion.figure>
                </div>

                <motion.ol className={styles.pillars} {...anim}>
                    {PILLARS.map((pillar, i) => (
                        <motion.li key={pillar.title} variants={fadeUp} className={styles.pillar}>
                            <span className={styles.pillarNum}>0{i + 1}</span>
                            <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                            <p className={styles.pillarText}>{pillar.text}</p>
                        </motion.li>
                    ))}
                </motion.ol>
            </div>
        </section>
    );
}
