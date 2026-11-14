"use client";

import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import CountUp from "./CountUp";
import styles from "./MissionVision.module.css";

const blocks = [
    {
        title: "Our Mission",
        text: "To awaken the extraordinary within every brand — turning vision into influence, and ambition into enduring value through strategy, creativity and technology.",
    },
    {
        title: "Our Vision",
        text: "To create a world inspired by brands with purpose, and to shape ideas that transcend time, industries and generations.",
    },
];

const stats = [
    { value: 13, suffix: "+", unit: "Years", text: "Started in 2013 and growing stronger every year" },
    { value: 100, suffix: "+", unit: "", text: "Projects delivered across industries and sectors" },
    { value: 40, suffix: "+", unit: "", text: "Brands that trust us with their growth" },
];

export default function MissionVision() {
    return (
        <section data-bleed className={styles.missionVisionSection}>
            <div className={styles.container}>
                <div className={styles.left}>
                    {blocks.map((block, i) => (
                        <ScrollReveal key={block.title} direction="right" delay={0.1 + i * 0.15}>
                            <div className={styles.block}>
                                <h2 className={styles.title}>{block.title}</h2>
                                <p className={styles.text}>{block.text}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                    <ScrollReveal direction="up" delay={0.4}>
                        <Link href="/clients" className={styles.ctaBtn}>
                            Discover Our Work
                        </Link>
                    </ScrollReveal>
                </div>

                <div className={styles.right}>
                    {stats.map((stat, i) => (
                        <ScrollReveal key={stat.text} direction="left" delay={0.15 + i * 0.15}>
                            <div className={styles.stat}>
                                <div className={styles.statValue}>
                                    <CountUp end={stat.value} suffix={stat.suffix} />
                                    {stat.unit && <span className={styles.statUnit}>{stat.unit}</span>}
                                </div>
                                <p className={styles.statText}>{stat.text}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
