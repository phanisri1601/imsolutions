"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./PartnersSection.module.css";

const PARTNERS = [
    { src: "/clients/tatahousing.png", alt: "Tata Housing" },
    { src: "/clients/RMZcorp.png", alt: "RMZ" },
    { src: "/clients/prestigegroup.png", alt: "Prestige Group" },
    { src: "/clients/kotak.png", alt: "Kotak" },
    { src: "/clients/homelane.png", alt: "HomeLane" },
    { src: "/clients/houseofhiranandani.png", alt: "House of Hiranandani" },
    { src: "/clients/lakmesalon.png", alt: "Lakme Salon" },
    { src: "/clients/sleepwell.png", alt: "Sleepwell" },
    { src: "/clients/living-water.png", alt: "Living Water" },
    { src: "/clients/sjr.png", alt: "SJR" },
    { src: "/clients/brigade.png", alt: "Brigade Group" },
    { src: "/clients/caratlane.png", alt: "CaratLane" },
];

const LEFT_IMAGES = [
    { src: "/clients-showcase/featured-jewellery.png", className: "collageBack" },
    { src: "/clients-showcase/retail.png", className: "collageFront" },
];

const RIGHT_IMAGES = [
    { src: "/clients-showcase/hospitality.png", className: "collageBack" },
    { src: "/clients-showcase/real-estate.png", className: "collageFront" },
];

type PartnersSectionProps = {
    /** Keep the logo marquee inside the page container instead of full width */
    contained?: boolean;
};

export default function PartnersSection({ contained = false }: PartnersSectionProps) {
    return (
        <section className={styles.partnersSection} aria-labelledby="partners-heading">
            <div className={styles.intro}>
                <div className={`${styles.collage} ${styles.collageLeft}`} aria-hidden="true">
                    {LEFT_IMAGES.map((img) => (
                        <div key={img.src} className={`${styles.collagePhoto} ${styles[img.className]}`}>
                            <Image src={img.src} alt="" fill sizes="160px" className={styles.collageImg} />
                        </div>
                    ))}
                </div>

                <div className={styles.introCenter}>
                    <span className={styles.eyebrow}>Our Clients</span>
                    <h2 id="partners-heading" className={styles.statement}>
                        Our work isn&apos;t just beautiful, it&apos;s built to perform. We believe great
                        marketing is measured by the growth it creates, and we bring strategy, creativity
                        and execution together for every brand we partner with.
                    </h2>
                    <Link href={contained ? "/services/online" : "/clients"} className={styles.ctaBtn}>
                        {contained ? "Explore Our Services" : "Discover Our Work"}
                    </Link>
                </div>

                <div className={`${styles.collage} ${styles.collageRight}`} aria-hidden="true">
                    {RIGHT_IMAGES.map((img) => (
                        <div key={img.src} className={`${styles.collagePhoto} ${styles[img.className]}`}>
                            <Image src={img.src} alt="" fill sizes="160px" className={styles.collageImg} />
                        </div>
                    ))}
                </div>
            </div>

            <h3 className={styles.trustedTitle}>Trusted by leading brands across industries</h3>

            <div
                className={`${styles.partnersMarquee} ${contained ? styles.partnersMarqueeContained : ""}`}
                role="region"
                aria-label="Our client logos"
            >
                <div className={styles.partnersTrack}>
                    {[0, 1].map((copy) => (
                        <div
                            key={copy}
                            className={styles.partnersSet}
                            role={copy === 0 ? "list" : undefined}
                            aria-hidden={copy === 1 ? true : undefined}
                        >
                            {PARTNERS.map((partner) => (
                                <div
                                    key={partner.src}
                                    className={styles.partnerLogo}
                                    role={copy === 0 ? "listitem" : undefined}
                                >
                                    <Image
                                        src={partner.src}
                                        alt={copy === 0 ? partner.alt : ""}
                                        fill
                                        sizes="(max-width: 768px) 110px, 160px"
                                        className={styles.partnerImg}
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
