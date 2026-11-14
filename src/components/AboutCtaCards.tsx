"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import styles from "./AboutCtaCards.module.css";

const LEFT_IMAGES = [
    "/clients-showcase/featured-jewellery.png",
    "/clients-showcase/real-estate.png",
    "/clients-showcase/hospitality.png",
    "/clients-showcase/retail.png",
    "/clients-showcase/healthcare.png",
];

const RIGHT_IMAGES = [
    "/image%20snew/4.jpeg",
    "/image%20snew/3.jpeg",
    "/image%20snew/5.jpeg",
    "/image%20snew/10.jpeg",
    "/image%20snew/6.jpeg",
];

const INTERVAL_MS = 1000;

function RotatingCard({ images, index }: { images: string[]; index: number }) {
    const active = index % images.length;
    return (
        <div className={styles.imageCard} aria-hidden="true">
            {images.map((src, i) => (
                <Image
                    key={src}
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 50vw, 25vw"
                    className={`${styles.image} ${i === active ? styles.imageActive : ""}`}
                />
            ))}
        </div>
    );
}

export default function AboutCtaCards() {
    const reduceMotion = useReducedMotion();
    const [tick, setTick] = useState(0);

    useEffect(() => {
        if (reduceMotion) return;
        const id = window.setInterval(() => setTick((t) => t + 1), INTERVAL_MS);
        return () => window.clearInterval(id);
    }, [reduceMotion]);

    return (
        <section data-bleed className={styles.section}>
            <div className={styles.grid}>
                <ScrollReveal direction="right" delay={0.1} className={styles.side}>
                    <RotatingCard images={LEFT_IMAGES} index={tick} />
                </ScrollReveal>

                <ScrollReveal direction="up" delay={0.2} className={styles.middle}>
                    <div className={styles.ctaCard}>
                        <span className={styles.ctaWatermark} aria-hidden="true">IM</span>
                        <h2 className={styles.ctaTitle}>
                            Great Ideas Deserve Great Execution. Let&apos;s Make It Happen!
                        </h2>
                        <Link href="/contact" className={styles.ctaBtn}>
                            Let&apos;s Collaborate
                        </Link>
                    </div>
                </ScrollReveal>

                <ScrollReveal direction="left" delay={0.1} className={styles.side}>
                    <RotatingCard images={RIGHT_IMAGES} index={tick + 2} />
                </ScrollReveal>
            </div>
        </section>
    );
}
