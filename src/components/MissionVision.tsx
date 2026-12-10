import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import styles from "./MissionVision.module.css";

const ITEMS = [
    {
        label: "Our Mission",
        statement: "To awaken the extraordinary within every brand.",
        detail: "Turning vision into influence, and ambition into enduring value.",
        image: "/image%20snew/6.jpeg",
        alt: "IM Solutions team walking through a sunlit office",
    },
    {
        label: "Our Vision",
        statement: "To create a world inspired by brands with purpose.",
        detail: "To shape ideas that transcend time, industries, and generations.",
        image: "/image%20snew/9.jpeg",
        alt: "Architectural blueprint with a pen and notebook on a desk",
    },
];

export default function MissionVision() {
    return (
        <section className={styles.missionVisionSection} aria-labelledby="mission-vision-heading">
            <div className={styles.container}>
                <Reveal className={styles.header}>
                    <span className="ims-eyebrow">Mission &amp; Vision</span>
                    <h2 id="mission-vision-heading" className="ims-heading">
                        What we exist to do.
                    </h2>
                </Reveal>

                <RevealGroup as="ul" className={styles.grid} stagger={0.15}>
                    {ITEMS.map((item, index) => (
                        <RevealItem as="li" key={item.label} className={styles.card}>
                            <div className={styles.imageWrapper} data-reveal="image">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={item.image} alt={item.alt} className={styles.image} loading="lazy" />
                            </div>
                            <div className={styles.body}>
                                <span className={styles.label}>
                                    <span className={styles.index} aria-hidden="true">0{index + 1}</span>
                                    {item.label}
                                </span>
                                <h3 className={styles.statement}>{item.statement}</h3>
                                <p className={styles.detail}>{item.detail}</p>
                            </div>
                        </RevealItem>
                    ))}
                </RevealGroup>
            </div>
        </section>
    );
}
