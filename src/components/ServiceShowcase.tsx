'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import styles from './ServiceShowcase.module.css';

export type ShowcaseService = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  steps: string[];
};

type Props = {
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  intro?: string;
  services: ShowcaseService[];
};

const ease = [0.22, 1, 0.36, 1] as const;

const rise = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const reveal = {
  hidden: { clipPath: 'inset(12% 12% 12% 12% round 24px)', opacity: 0, scale: 1.04 },
  visible: {
    clipPath: 'inset(0% 0% 0% 0% round 24px)',
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease },
  },
};

export default function ServiceShowcase({
  eyebrow = 'Services',
  title = 'How we help you',
  titleAccent = 'grow.',
  intro,
  services,
}: Props) {
  const reduce = useReducedMotion();
  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.2 } };

  return (
    <section className={styles.section} aria-labelledby="service-showcase-heading">
      <motion.header className={styles.head} variants={group} {...inView}>
        <motion.span variants={rise} className={styles.eyebrow}>
          {eyebrow}
        </motion.span>
        <motion.h2 variants={rise} id="service-showcase-heading" className={styles.heading}>
          {title} <em>{titleAccent}</em>
        </motion.h2>
        {intro && (
          <motion.p variants={rise} className={styles.intro}>
            {intro}
          </motion.p>
        )}
      </motion.header>

      <ol className={styles.list}>
        {services.map((s, i) => (
          <li key={s.slug} className={`${styles.item} ${i % 2 === 1 ? styles.flip : ''}`}>
            <motion.div className={styles.mediaWrap} variants={reduce ? undefined : reveal} {...(reduce ? {} : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.3 } })}>
              <div className={styles.media}>
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(max-width: 960px) 100vw, 50vw"
                  className={styles.image}
                />
              </div>
              <span className={styles.bigNum} aria-hidden="true">
                0{i + 1}
              </span>
            </motion.div>

            <motion.div className={styles.content} variants={group} {...inView}>
              <motion.div variants={rise} className={styles.topline}>
                <span className={styles.num}>0{i + 1}</span>
                <span className={styles.tag}>{s.tag}</span>
              </motion.div>

              <motion.h3 variants={rise} className={styles.title}>
                {s.title}
              </motion.h3>
              <motion.p variants={rise} className={styles.desc}>
                {s.description}
              </motion.p>
              <motion.p variants={rise} className={styles.detail}>
                {s.detail}
              </motion.p>

              <motion.ul variants={rise} className={styles.highlights}>
                {s.highlights.map((h) => (
                  <li key={h}>
                    <span className={styles.check} aria-hidden="true">
                      <FiCheck />
                    </span>
                    {h}
                  </li>
                ))}
              </motion.ul>

              <motion.div variants={rise} className={styles.steps}>
                <span className={styles.stepsLabel}>How we work</span>
                <ol className={styles.stepList}>
                  {s.steps.map((step, n) => (
                    <li key={step}>
                      <span className={styles.stepNum}>{n + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </motion.div>

              <motion.div variants={rise} className={styles.actions}>
                <Link href={`/services/${s.slug}`} className={styles.primary}>
                  Explore service
                  <FiArrowUpRight aria-hidden="true" className={styles.primaryIcon} />
                </Link>
                <Link href="/contact" className={styles.secondary}>
                  Talk to our team
                </Link>
              </motion.div>
            </motion.div>
          </li>
        ))}
      </ol>
    </section>
  );
}
