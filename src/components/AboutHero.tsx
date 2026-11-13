'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiChevronDown } from 'react-icons/fi';
import styles from './AboutHero.module.css';

const img = (n: string) => `/image%20snew/${n}`;

type Photo = { src: string; cls: string };

const leftPhotos: Photo[] = [
  { src: img('6.jpeg'), cls: 'large' },
  { src: img('3.jpeg'), cls: 'small' },
  { src: img('10.jpeg'), cls: 'tiny' },
];

const rightPhotos: Photo[] = [
  { src: img('5.jpeg'), cls: 'large' },
  { src: img('4.jpeg'), cls: 'small' },
  { src: img('11.jpeg'), cls: 'tiny' },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Cluster({
  photos,
  side,
  reduceMotion,
}: {
  photos: Photo[];
  side: 'left' | 'right';
  reduceMotion: boolean | null;
}) {
  return (
    <motion.div
      className={`${styles.cluster} ${side === 'left' ? styles.clusterLeft : styles.clusterRight}`}
      aria-hidden="true"
    >
      {photos.map((p, i) => (
        <motion.div
          key={p.src}
          className={`${styles.photo} ${styles[p.cls]}`}
          initial={reduceMotion ? false : { opacity: 0, x: side === 'left' ? '-120vw' : '120vw' }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            x: { duration: 1.4, delay: 0.2 + i * 0.18, ease },
            opacity: { duration: 0.9, delay: 0.2 + i * 0.18, ease: 'easeOut' },
          }}
        >
          <div className={styles.photoInner}>
            <Image src={p.src} alt="" fill sizes="(max-width: 1100px) 40vw, 320px" className={styles.photoImg} priority />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function AboutHero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const scrollNext = () => {
    const el = ref.current;
    if (!el) return;
    window.scrollTo({ top: el.offsetTop + el.offsetHeight - 70, behavior: 'smooth' });
  };

  const fade = (delay: number, y = 28) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease },
        };

  return (
    <section ref={ref} className={styles.hero} data-bleed>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.grid}>
        <Cluster photos={leftPhotos} side="left" reduceMotion={reduceMotion} />

        <div className={styles.center}>
          <motion.span className={styles.eyebrow} {...fade(0.05, 12)}>
            About Us
          </motion.span>

          <h1 className={styles.title}>
            <motion.span className={styles.titleLine} {...fade(0.15, 40)}>
              Every Brand Follows
            </motion.span>
            <motion.span className={styles.titleLine} {...fade(0.28, 40)}>
              A Journey. <span className={styles.titleAccent}>We Design It.</span>
            </motion.span>
          </h1>

          <motion.p className={styles.desc} {...fade(0.45, 20)}>
            From strategy and branding to digital and on-ground campaigns, we combine creativity
            and technology to build brands that grow, influence and leave a lasting legacy.
          </motion.p>

          <motion.div className={styles.actions} {...fade(0.6, 16)}>
            <Link href="/services/online" className={styles.btnPrimary}>
              Explore Our Services <FiArrowRight aria-hidden="true" />
            </Link>
            <Link href="/contact" className={styles.btnGhost}>
              Let&apos;s Talk
            </Link>
          </motion.div>

          <motion.div className={styles.metaRow} {...fade(0.75, 12)}>
            <span><strong>Since 2013</strong> Bangalore</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span><strong>100+</strong> Projects</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span><strong>40+</strong> Brands</span>
          </motion.div>
        </div>

        <Cluster photos={rightPhotos} side="right" reduceMotion={reduceMotion} />
      </div>

      <motion.button
        type="button"
        className={styles.scrollCue}
        onClick={scrollNext}
        aria-label="Scroll to next section"
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FiChevronDown />
      </motion.button>
    </section>
  );
}
