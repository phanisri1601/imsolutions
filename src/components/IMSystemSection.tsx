"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import styles from "./IMSystemSection.module.css";

interface Panel {
    id: string;
    num: string;
    label: string;
    heading: string[]; // rendered as separate lines
    content: string[]; // paragraphs
    quote?: string;
    accent: string; // tint used for this stage's visual card
    image?: string;
}

const SYSTEM: Panel = {
    id: "system",
    num: "00",
    label: "The IM System™",
    heading: ["One System.", "Infinite Possibilities."],
    content: [
        "A structured framework that moves every project through six interconnected stages, turning ideas into measurable business growth.",
    ],
    quote: "Not scattered. Not reactive. Designed to perform.",
    accent: "#1a1a1a",
};

const STAGES: Panel[] = [
    {
        id: "discover",
        num: "01",
        label: "Discover",
        heading: ["Every Great Brand Begins", "With Understanding."],
        content: [
            "We study markets before we shape messages  market research, consumer behaviour and brand discovery workshops uncover the opportunities others overlook.",
        ],
        quote: "The strongest ideas rarely come first.",
        accent: "#B5895B",
        image: "Discover.png",
    },
    {
        id: "strategize",
        num: "02",
        label: "Strategize",
        heading: ["Clarity Creates Direction."],
        content: [
            "Brand positioning, communication strategy and go-to-market planning  every decision engineered to move your business towards measurable growth.",
        ],
        quote: "Without strategy, creativity becomes decoration.",
        accent: "#28425E",
        image: "Strategize.png",
    },
    {
        id: "create",
        num: "03",
        label: "Create",
        heading: ["Ideas Deserve", "Extraordinary Execution."],
        content: [
            "Brand identities, campaigns, websites and digital experiences  work that's visually compelling and commercially effective.",
        ],
        quote: "Beautiful design earns attention. Meaningful design earns loyalty.",
        accent: "#5B3A6B",
        image: "Create.png",
    },
    {
        id: "amplify",
        num: "04",
        label: "Amplify",
        heading: ["Visibility Without Strategy", "Is Noise."],
        content: [
            "Performance advertising, SEO, SEM and social  reaching the right audience with the right message at the right moment.",
        ],
        accent: "#1E6E63",
        image: "Amplify.png",
    },
    {
        id: "scale",
        num: "05",
        label: "Scale",
        heading: ["Growth Is Never", "An Accident."],
        content: [
            "Performance analytics, optimisation and automation  growing your business with confidence and consistency.",
        ],
        quote: "Brands that thrive don't advertise more. They improve continuously.",
        accent: "#1F5C3C",
        image: "Scale.jpeg",
    },
    {
        id: "legacy",
        num: "06",
        label: "Legacy",
        heading: ["The Greatest Brands", "Outlive Campaigns."],
        content: [
            "We build businesses that continue to create value, influence industries and stay relevant for years to come.",
        ],
        quote: "Campaigns create conversations. Brands create memories.",
        accent: "#8A6D1E",
        image: "Legacy.png",
    },
];

/* ----------------------------------------------------------------
   Scroll-driven stage story (pinned while you scroll):
   1. a small rounded photo card grows to fill the right half,
   2. words blur into focus,
   3. each photo wipes upward to reveal the next stage,
   4. the stage title + progress bars update at the bottom left.
   ---------------------------------------------------------------- */

const INTRO_SHARE = 0.14; // part of the scroll used for the card-grow intro
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const wordVariants = {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: (i: number) => ({
        opacity: 1,
        filter: "blur(0px)",
        transition: { duration: 0.8, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] as const },
    }),
};

function BlurWords({ text, className, startIndex = 0 }: { text: string; className?: string; startIndex?: number }) {
    const words = text.split(" ");
    return (
        <span className={className} aria-label={text}>
            {words.map((w, i) => (
                <motion.span
                    key={`${w}-${i}`}
                    className={styles.blurWord}
                    aria-hidden="true"
                    custom={startIndex + i}
                    variants={wordVariants}
                >
                    {w}
                    {i < words.length - 1 ? "\u00a0" : ""}
                </motion.span>
            ))}
        </span>
    );
}

export default function IMSystemSection() {
    const prefersReducedMotion = useReducedMotion();
    const sectionRef = useRef<HTMLElement | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    // pos: 0..1 intro, then 0..(n-1) through the stages
    const [intro, setIntro] = useState(prefersReducedMotion ? 1 : 0);
    const [stagePos, setStagePos] = useState(0);

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 900px)");
        const sync = () => setIsMobile(mq.matches);
        sync();
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, []);

    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

    useMotionValueEvent(scrollYProgress, "change", (v) => {
        const introP = prefersReducedMotion ? 1 : clamp01(v / INTRO_SHARE);
        const stageP = clamp01((v - INTRO_SHARE) / (1 - INTRO_SHARE)) * (STAGES.length - 1);
        setIntro(introP);
        setStagePos(stageP);
    });

    const active = Math.min(STAGES.length - 1, Math.floor(stagePos + 0.0001));
    const wipe = stagePos - active; // 0..1 progress of the current photo wiping away
    const panel = STAGES[active];

    /* ---------- Phones: simple stacked story with the same blur-in ---------- */
    if (isMobile) {
        return (
            <section className={styles.storyMobile}>
                <motion.div
                    className={styles.storyIntro}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                >
                    <h2 className={styles.storyTitle}>
                        {SYSTEM.heading.map((line, i) => (
                            <BlurWords key={line} text={line} className={styles.headingLine} startIndex={i * 3} />
                        ))}
                    </h2>
                    {SYSTEM.content.map((p) => (
                        <p key={p} className={styles.storyCopy}>
                            <BlurWords text={p} startIndex={6} />
                        </p>
                    ))}
                    {SYSTEM.quote && <p className={styles.storyQuote}>{SYSTEM.quote}</p>}
                </motion.div>

                <ol className={styles.storyList}>
                    {STAGES.map((s) => (
                        <motion.li
                            key={s.id}
                            className={styles.storyItem}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.35 }}
                        >
                            {s.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={encodeURI(`/IM System/${s.image}`)} alt="" className={styles.storyItemImage} />
                            ) : null}
                            <span className={styles.storyStep}>
                                {s.num} &middot; {s.label}
                            </span>
                            <h3 className={styles.storyItemTitle}>
                                <BlurWords text={s.heading.join(" ")} />
                            </h3>
                            {s.content.map((p) => (
                                <p key={p} className={styles.storyItemCopy}>{p}</p>
                            ))}
                        </motion.li>
                    ))}
                </ol>
            </section>
        );
    }

    /* ---------- Desktop: pinned scroll story ---------- */
    const frameStyle = {
        width: `calc(260px * ${1 - intro} + 100% * ${intro})`,
        height: `calc(340px * ${1 - intro} + 100% * ${intro})`,
        borderRadius: `${12 * (1 - intro)}px`,
        transform: `translate(${-55 * (1 - intro)}%, ${90 * (1 - intro)}px)`,
    };

    return (
        <section
            ref={sectionRef}
            data-bleed
            className={styles.story}
            style={{ height: `${(STAGES.length + 1) * 100}vh` }}
        >
            <div className={styles.storyStage}>
                <div className={styles.storyContent}>
                    <motion.div
                        className={styles.storyIntro}
                        initial={prefersReducedMotion ? "visible" : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <h2 className={styles.storyTitle}>
                            {SYSTEM.heading.map((line, i) => (
                                <BlurWords key={line} text={line} className={styles.headingLine} startIndex={i * 3} />
                            ))}
                        </h2>
                        {SYSTEM.content.map((p) => (
                            <p key={p} className={styles.storyCopy}>
                                <BlurWords text={p} startIndex={6} />
                            </p>
                        ))}
                        {SYSTEM.quote && (
                            <p className={styles.storyQuote}>
                                <BlurWords text={SYSTEM.quote} startIndex={20} />
                            </p>
                        )}
                    </motion.div>

                    <div className={styles.storyMore}>
                        <p>
                            Too often, research, branding, advertising and digital are handled in pieces, each pulling in its own direction. The IM System™ brings them into one connected journey, so every decision builds on the one before it.
                        </p>
                        <p>
                            We begin by understanding your market, turn that insight into a clear strategy, and carry it through creative work, campaigns and continuous improvement, with one team accountable from the first conversation onwards.
                        </p>
                        <Link href="/contact" className={styles.storyLink}>
                            Start the journey <span aria-hidden="true">→</span>
                        </Link>
                    </div>

                    <div className={styles.storyFooter} aria-live="polite">
                        <motion.div
                            key={panel.id}
                            initial={prefersReducedMotion ? "visible" : "hidden"}
                            animate="visible"
                        >
                            <span className={styles.storyStep}>
                                {panel.num} &middot; {panel.label}
                            </span>
                            <h3 className={styles.storySlideTitle}>
                                <BlurWords text={panel.heading.join(" ")} />
                            </h3>
                            {panel.content.map((p) => (
                                <p key={p} className={styles.storySlideCopy}>
                                    <BlurWords text={p} startIndex={4} />
                                </p>
                            ))}
                        </motion.div>

                        <div className={styles.storyProgress} aria-hidden="true">
                            {STAGES.map((s, i) => {
                                const fill = i < active ? 1 : i === active ? (i === STAGES.length - 1 ? 1 : wipe) : 0;
                                return (
                                    <span
                                        key={s.id}
                                        className={`${styles.storyProgressStep} ${i === active ? styles.storyProgressActive : ""}`}
                                    >
                                        <span className={styles.storyProgressFill} style={{ transform: `scaleX(${fill})` }} />
                                    </span>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className={styles.storyMedia}>
                    <div className={styles.storyFrame} style={frameStyle}>
                        {STAGES.map((s, i) => {
                            const scale = i < active ? 0 : i === active ? 1 - wipe : 1;
                            const drift = i === active ? wipe : 0;
                            return (
                                <div
                                    key={s.id}
                                    className={styles.storySlide}
                                    style={{
                                        zIndex: STAGES.length - i,
                                        transform: `scaleY(${scale})`,
                                    }}
                                >
                                    {s.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={encodeURI(`/IM System/${s.image}`)}
                                            alt={i === active ? `${s.label} stage` : ""}
                                            className={styles.storyImage}
                                            style={{
                                                transform: `translateY(${drift * -8}%) scale(1.15) scaleY(${scale > 0.001 ? 1 / scale : 1})`,
                                            }}
                                        />
                                    ) : null}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
