import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import styles from "./PartnersSection.module.css";

type Logo = { src: string; alt: string };

// Grouped by sector so real estate doesn't dominate a single strip.
const ROWS: { sector: string; logos: Logo[]; reverse?: boolean }[] = [
    {
        sector: "Real Estate",
        logos: [
            { src: "/clients/tatahousing.png", alt: "Tata Housing" },
            { src: "/clients/prestigegroup.png", alt: "Prestige Group" },
            { src: "/clients/RMZcorp.png", alt: "RMZ" },
            { src: "/clients/brigade.png", alt: "Brigade Group" },
            { src: "/clients/houseofhiranandani.png", alt: "House of Hiranandani" },
            { src: "/clients/sjr.png", alt: "SJR Primecorp" },
            { src: "/clients/shriramland.png", alt: "Shriram Land" },
            { src: "/clients/salrpuriasatva.png", alt: "Salarpuria Sattva" },
        ],
    },
    {
        sector: "Retail, Finance & Lifestyle",
        reverse: true,
        logos: [
            { src: "/clients/kotak.png", alt: "Kotak" },
            { src: "/clients/axis.png", alt: "Axis" },
            { src: "/clients/homelane.png", alt: "HomeLane" },
            { src: "/clients/lakmesalon.png", alt: "Lakmé Salon" },
            { src: "/clients/caratlane.png", alt: "CaratLane" },
            { src: "/clients/sleepwell.png", alt: "Sleepwell" },
            { src: "/clients/cafecfoffeeday.png", alt: "Café Coffee Day" },
            { src: "/clients/living-water.png", alt: "Living Water" },
        ],
    },
];

function LogoSet({ logos, hidden }: { logos: Logo[]; hidden?: boolean }) {
    return (
        <div className={styles.partnersSet} role={hidden ? undefined : "list"} aria-hidden={hidden || undefined}>
            {logos.map((logo, i) => (
                <div
                    key={logo.src}
                    className={styles.partnerLogo}
                    role={hidden ? undefined : "listitem"}
                    style={{ "--i": i } as React.CSSProperties}
                >
                    <Image
                        src={logo.src}
                        alt={hidden ? "" : `${logo.alt} logo`}
                        fill
                        sizes="(max-width: 768px) 120px, 160px"
                        className={styles.partnerImg}
                    />
                </div>
            ))}
        </div>
    );
}

export default function PartnersSection() {
    return (
        <section className={styles.partnersSection} aria-labelledby="clients-heading">
            <Reveal className={styles.partnersHeader}>
                <div>
                    <span className="ims-eyebrow">Our Clients</span>
                    <h2 id="clients-heading" className="ims-heading">
                        Trusted by brands that lead their markets.
                    </h2>
                </div>
                <div className={styles.partnersAside}>
                    <p className="ims-lead">
                        40+ businesses across 8 industries, from India&apos;s leading developers to
                        household retail and lifestyle names.
                    </p>
                    <Link href="/clients" className={styles.partnersLink}>
                        View all clients <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </Reveal>

            <Reveal className={styles.rows} delay={0.15} data-reveal="logos">
                {ROWS.map((row) => (
                    <div key={row.sector} className={styles.row}>
                        <span className={styles.sector}>{row.sector}</span>
                        <div
                            className={styles.partnersMarquee}
                            role="region"
                            aria-label={`${row.sector} client logos`}
                            tabIndex={0}
                        >
                            <div className={`${styles.partnersTrack} ${row.reverse ? styles.reverse : ""}`}>
                                <LogoSet logos={row.logos} />
                                <LogoSet logos={row.logos} hidden />
                            </div>
                        </div>
                    </div>
                ))}
            </Reveal>
        </section>
    );
}
