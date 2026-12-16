'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import styles from './IntegratedStatement.module.css';

/* Words wrapped in * are shown in red italic. */
const STATEMENT =
  'We bring *strategy,* *creativity,* *technology,* media, outdoor and production together to build meaningful connections between brands and people.';

const PHOTOS = [
  { src: '/aervice/WhatsApp Image 2026-07-17 at 2.50.02 PM.jpeg', label: 'Strategy', alt: 'Notebook with Brand Strategy written on it' },
  { src: '/aervice/WhatsApp Image 2026-07-17 at 2.50.14 PM.jpeg', label: 'Ideas', alt: 'Red poster reading Ideas That Stick' },
  { src: '/aervice/WhatsApp Image 2026-07-17 at 2.50.35 PM.jpeg', label: 'Outdoor', alt: 'City billboard reading Move Forward' },
  { src: '/aervice/WhatsApp Image 2026-07-17 at 2.50.41 PM.jpeg', label: 'Production', alt: 'Film crew on a studio set' },
];

function Word({
  word,
  accent,
  progress,
  range,
}: {
  word: string;
  accent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span className={accent ? styles.accent : undefined} style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
}

export default function IntegratedStatement() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: textRef, offset: ['start 85%', 'end 45%'] });

  const words = STATEMENT.split(' ');

  return (
    <section className={styles.section} aria-label="Integrated by design">
      <div className={styles.intro}>
        <span className={styles.eyebrow}>Integrated by design</span>
        <p ref={textRef} className={styles.statement}>
          {words.map((raw, i) => {
            const accent = raw.startsWith('*');
            const word = raw.replace(/\*/g, '');
            if (reduce) {
              return (
                <span key={i} className={accent ? styles.accent : undefined}>
                  {word}{' '}
                </span>
              );
            }
            const start = i / words.length;
            return (
              <Word
                key={i}
                word={word}
                accent={accent}
                progress={scrollYProgress}
                range={[start, start + 1 / words.length]}
              />
            );
          })}
        </p>
        <p className={styles.tagline}>
          <span>Integrated by design.</span>
          <span>Impact by destination.</span>
        </p>
      </div>

      <ul className={styles.gallery}>
        {PHOTOS.map((p, i) => (
          <motion.li
            key={p.src}
            className={styles.item}
            initial={reduce ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <figure className={styles.figure}>
              <div className={styles.frame}>
                <Image
                  src={encodeURI(p.src)}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 760px) 50vw, 25vw"
                  className={styles.img}
                />
              </div>
              <figcaption className={styles.caption}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {p.label}
              </figcaption>
            </figure>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
