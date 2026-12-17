"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import styles from "./PartnersSection.module.css";

type Logo = { src: string; alt: string };

const ROW_ONE: Logo[] = [
    { src: "/clients/tatahousing.png", alt: "Tata Housing" },
    { src: "/clients/RMZcorp.png", alt: "RMZ" },
    { src: "/clients/prestigegroup.png", alt: "Prestige Group" },
    { src: "/clients/brigade.png", alt: "Brigade Group" },
    { src: "/clients/sjr.png", alt: "SJR Primecorp" },
    { src: "/clients/houseofhiranandani.png", alt: "House of Hiranandani" },
    { src: "/clients/shriramland.png", alt: "Shriram Land" },
    { src: "/clients/vaswani.png", alt: "Vaswani Group" },
];

const ROW_TWO: Logo[] = [
    { src: "/clients/kotak.png", alt: "Kotak" },
    { src: "/clients/axis.png", alt: "Axis Bank" },
    { src: "/clients/homelane.png", alt: "HomeLane" },
    { src: "/clients/lakmesalon.png", alt: "Lakme Salon" },
    { src: "/clients/sleepwell.png", alt: "Sleepwell" },
    { src: "/clients/caratlane.png", alt: "CaratLane" },
    { src: "/clients/living-water.png", alt: "Living Water" },
    { src: "/clients/cafecfoffeeday.png", alt: "Cafe Coffee Day" },
];

const SECTORS = [
    { src: "/clients-showcase/real-estate.png", label: "Real Estate" },
    { src: "/clients-showcase/featured-jewellery.png", label: "Jewellery" },
    { src: "/clients-showcase/retail.png", label: "Retail" },
    { src: "/clients-showcase/hospitality.png", label: "Hospitality" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const rise = {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const group = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const tile = {
    hidden: { opacity: 0, y: 50, clipPath: "inset(30% 0 0 0 round 18px)" },
    visible: {
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0 0 0 round 18px)",
        transition: { duration: 1, ease },
    },
};

/**
 * Photo tile with an inside-the-frame parallax (after the Montale merch cards):
 * the photo is taller than the frame and slides upward, smoothed, as the tile scrolls past.
 */
function SectorTile({ sector, index, reduce }: { sector: (typeof SECTORS)[number]; index: number; reduce: boolean | null }) {
    const ref = useRef<HTMLLIElement | null>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });
    const y = useTransform(smooth, [0, 1], ["0%", "-16.67%"]); // the extra 20% of height, as a share of itself

    return (
        <motion.li ref={ref} variants={reduce ? undefined : tile} className={styles.sector}>
            <motion.div className={styles.sectorParallax} style={reduce ? undefined : { y }}>
                <Image
                    src={sector.src}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 50vw, 25vw"
                    className={styles.sectorImg}
                />
            </motion.div>
            <span className={styles.sectorShade} aria-hidden="true" />
            <span className={styles.sectorNum}>0{index + 1}</span>
            <span className={styles.sectorLabel}>{sector.label}</span>
        </motion.li>
    );
}

function LogoRow({ logos, reverse, label }: { logos: Logo[]; reverse?: boolean; label: string }) {
    return (
        <div className={styles.marquee} role="region" aria-label={label}>
            <div className={`${styles.track} ${reverse ? styles.trackReverse : ""}`}>
                {[0, 1].map((copy) => (
                    <ul key={copy} className={styles.set} aria-hidden={copy === 1 ? true : undefined}>
                        {logos.map((logo) => (
                            <li key={logo.src} className={styles.logoCard}>
                                <Image
                                    src={logo.src}
                                    alt={copy === 0 ? `${logo.alt} logo` : ""}
                                    fill
                                    sizes="160px"
                                    className={styles.logoImg}
                                />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

type PartnersSectionProps = {
    /** Used on the Clients page: CTA points to services instead of the clients page */
    contained?: boolean;
};

export default function PartnersSection({ contained = false }: PartnersSectionProps) {
    const reduce = useReducedMotion();
    const inView = reduce
        ? {}
        : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

    return (
        <section className={styles.section} aria-labelledby="partners-heading">
            <motion.header className={styles.head} variants={group} {...inView}>
                <div>
                    <motion.span variants={rise} className={styles.eyebrow}>
                        Our Clients
                    </motion.span>
                    <motion.h2 variants={rise} id="partners-heading" className={styles.heading}>
                        Work that looks good and <em>performs.</em>
                    </motion.h2>
                </div>
                <motion.div variants={rise} className={styles.headSide}>
                    <p className={styles.lead}>
                        We measure great marketing by the growth it creates, bringing strategy,
                        creativity and execution together for every brand we partner with.
                    </p>
                    <Link href={contained ? "/services/online" : "/clients"} className={styles.cta}>
                        {contained ? "Explore our services" : "Discover our work"}
                        <span className={styles.ctaArrow} aria-hidden="true">→</span>
                    </Link>
                </motion.div>
            </motion.header>

            <motion.ul className={styles.sectors} variants={group} {...inView}>
                {SECTORS.map((sector, i) => (
                    <SectorTile key={sector.label} sector={sector} index={i} reduce={reduce} />
                ))}
            </motion.ul>

            <motion.div className={styles.logos} variants={rise} {...inView}>
                <p className={styles.trusted}>
                    <span className={styles.trustedLine} aria-hidden="true" />
                    Trusted by leading brands across industries
                    <span className={styles.trustedLine} aria-hidden="true" />
                </p>
                <LogoRow logos={ROW_ONE} label="Real estate client logos" />
                <LogoRow logos={ROW_TWO} reverse label="Retail, finance and lifestyle client logos" />
            </motion.div>
        </section>
    );
}
