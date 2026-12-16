'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './ImpactGallery.module.css';

/* First item is the large feature tile. */
const WORK = [
  {
    src: '/aervice/3957978b-1b40-4818-8063-1ba2b2ed9cb9.png',
    tag: 'Outdoor',
    title: 'Built for what’s next',
    alt: 'Night-time billboard showing an off-road vehicle on a cliff',
  },
  {
    src: '/aervice/97a558b2-4527-4183-a2be-3097a73e415d.png',
    tag: 'Brand environment',
    title: 'Ideas that move',
    alt: 'Large red lettering reading Ideas That Move on a sunlit wall',
  },
  {
    src: '/aervice/761dde1e-3339-4099-ad1b-b9dbefb40b3f.png',
    tag: 'Transit media',
    title: 'Future ready',
    alt: 'Bus shelter poster reading Future Ready',
  },
  {
    src: '/aervice/34843754-92c9-4981-a003-a0dc0918ac21.png',
    tag: 'Production',
    title: 'Studio product shoot',
    alt: 'Classic car lit in a photo studio',
  },
  {
    src: '/aervice/f89cad5e-dc84-4c26-826b-a548309c827c.png',
    tag: 'Social & mobile',
    title: 'Stronger together',
    alt: 'Phone showing a social campaign reading Stronger Together',
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function ImpactGallery() {
  const reduce = useReducedMotion();
  const rise = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };
  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.15 } };

  return (
    <section className={styles.section} aria-labelledby="impact-heading">
      <motion.header
        className={styles.head}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        {...inView}
      >
        <div>
          <motion.span variants={rise} className={styles.eyebrow}>
            Selected work
          </motion.span>
          <motion.h2 variants={rise} id="impact-heading" className={styles.heading}>
            Ideas that became <em>impact.</em>
          </motion.h2>
        </div>
        <motion.div variants={rise}>
          <Link href="/clients" className={styles.all}>
            View the showcase
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.header>

      <motion.ul
        className={styles.bento}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        {...inView}
      >
        {WORK.map((w, i) => (
          <motion.li
            key={w.src}
            className={`${styles.tile} ${i === 0 ? styles.feature : ''}`}
            variants={{
              hidden: { opacity: 0, clipPath: 'inset(18% 0% 0% 0% round 22px)' },
              visible: {
                opacity: 1,
                clipPath: 'inset(0% 0% 0% 0% round 22px)',
                transition: { duration: 1.1, ease },
              },
            }}
          >
            <Image
              src={w.src}
              alt={w.alt}
              fill
              sizes={i === 0 ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 760px) 50vw, 25vw'}
              className={styles.img}
            />
            <span className={styles.shade} aria-hidden="true" />
            <div className={styles.caption}>
              <span className={styles.tag}>{w.tag}</span>
              <h3 className={styles.title}>{w.title}</h3>
            </div>
            <span className={styles.index} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
