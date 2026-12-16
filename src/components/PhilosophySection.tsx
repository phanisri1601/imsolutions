import Image from "next/image";
import styles from "./PhilosophySection.module.css";

const STATEMENTS = [
    { line: "A logo is remembered.", note: "Identity that people recognise at a glance." },
    { line: "A campaign is noticed.", note: "Ideas placed where your audience already looks." },
    { line: "A brand is experienced.", note: "Every touchpoint telling the same story." },
];

export default function PhilosophySection() {
    return (
        <section className={styles.section} aria-labelledby="philosophy-heading">
            <header className={styles.head}>
                <div>
                    <span className={styles.eyebrow}>Our Philosophy</span>
                    <h2 id="philosophy-heading" className={styles.heading}>
                        Every brand follows a journey. <em>We design it.</em>
                    </h2>
                </div>
                <p className={styles.lead}>
                    We believe meaningful brands are never accidental. They are shaped through insight,
                    refined through creativity and strengthened by consistency. Every decision we make
                    is guided by purpose, because enduring brands are built one thoughtful choice at a
                    time.
                </p>
            </header>

            <div className={styles.body}>
                <figure className={styles.media}>
                    <Image
                        src="/philosophy-editorial.png"
                        alt="A designer's desk with brand strategy notebooks and moodboards"
                        fill
                        className={styles.image}
                        sizes="(max-width: 900px) 100vw, 45vw"
                    />
                    <figcaption className={styles.badge}>
                        <strong>Since 2013</strong>
                        <span>Building brands in Bengaluru</span>
                    </figcaption>
                </figure>

                <ol className={styles.statements}>
                    {STATEMENTS.map((item, index) => (
                        <li key={item.line} className={styles.statement}>
                            <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                            <div>
                                <p className={styles.line}>{item.line}</p>
                                <p className={styles.note}>{item.note}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
