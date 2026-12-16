'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './WhyBrandsChoose.module.css';

const STATS = [
  { value: '2013', label: 'Building brands since', count: false },
  { value: '100+', label: 'Projects delivered', count: true },
  { value: '40+', label: 'Brands partnered', count: true },
  { value: '360°', label: 'Online + offline, one team', count: false },
];

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function WhyBrandsChoose() {
  const reduce = useReducedMotion();
  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.25 } };

  return (
    <section className={styles.section} aria-labelledby="why-brands-heading">
      <motion.div
        className={styles.banner}
        initial={reduce ? false : { clipPath: 'inset(8% 6% 8% 6% round 28px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.3, ease }}
      >
        <Image
          src="/aervice/abdefc39-7b76-4b3a-85f0-503540871f50.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.img}
        />
        <span className={styles.shade} aria-hidden="true" />
        <span className={styles.mark} aria-hidden="true">
          IM
        </span>

        <motion.div
          className={styles.copy}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
          {...inView}
        >
          <motion.span variants={rise} className={styles.eyebrow}>
            Why IM Solutions
          </motion.span>
          <motion.h2 variants={rise} id="why-brands-heading" className={styles.heading}>
            Why brands <em>choose us.</em>
          </motion.h2>
          <motion.p variants={rise} className={styles.lead}>
            For more than a decade, businesses across Bengaluru and India have trusted us to turn ambition into
            brands people remember.
          </motion.p>
          <motion.div variants={rise} className={styles.actions}>
            <Link href="/about" className={styles.cta}>
              Our story
              <FiArrowUpRight aria-hidden="true" />
            </Link>
            <span className={styles.tagline}>Integrated by design. Measured by impact.</span>
          </motion.div>
        </motion.div>

        <motion.dl
          className={styles.stats}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } } }}
          {...inView}
        >
          {STATS.map((s) => (
            <motion.div key={s.label} variants={rise} className={styles.stat}>
              <dt data-gsap-count={s.count ? '' : undefined}>{s.value}</dt>
              <dd>{s.label}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
