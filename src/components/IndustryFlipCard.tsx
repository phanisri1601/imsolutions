"use client";

import { useState } from "react";
import styles from "./ClientsShowcase.module.css";

type Props = {
    label: string;
    image: string;
    description: string;
};

/**
 * Industry tile that flips to reveal a short description.
 * Hover flips it on desktop; tap (or Enter / Space) flips it on touch screens and keyboards.
 */
export default function IndustryFlipCard({ label, image, description }: Props) {
    const [flipped, setFlipped] = useState(false);

    return (
        <button
            type="button"
            className={`${styles.flipCard} ${flipped ? styles.flipCardFlipped : ""}`}
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            aria-label={`${label}: ${description}`}
        >
            <span className={styles.flipInner}>
                <span
                    className={`${styles.flipFace} ${styles.flipFront}`}
                    style={{ backgroundImage: `url(${image})` }}
                >
                    <span className={styles.industryLabel}>{label}</span>
                </span>
                <span className={`${styles.flipFace} ${styles.flipBack}`} aria-hidden="true">
                    <span className={styles.flipBackLabel}>{label}</span>
                    <span className={styles.flipBackText}>{description}</span>
                </span>
            </span>
        </button>
    );
}
