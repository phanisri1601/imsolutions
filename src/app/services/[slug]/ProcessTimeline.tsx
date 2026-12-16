'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiBarChart2, FiCompass, FiEdit3, FiRadio, FiTarget } from 'react-icons/fi';
import styles from './ProcessTimeline.module.css';

const steps = [
  {
    title: 'Understand',
    icon: FiCompass,
    when: 'Week 1',
    desc: 'We dive into your business, audience, competitors and goals to uncover what truly drives growth.',
    outputs: ['Discovery workshop', 'Audience insights', 'Competitor audit'],
  },
  {
    title: 'Strategise',
    icon: FiTarget,
    when: 'Week 2',
    desc: 'We build a clear, data-backed plan with the right channels, messaging and measurable targets.',
    outputs: ['Channel plan', 'Key messages', 'KPIs & budget'],
  },
  {
    title: 'Create',
    icon: FiEdit3,
    when: 'Weeks 3–4',
    desc: 'Our creative team crafts campaigns, content and experiences that capture attention and connect.',
    outputs: ['Campaign creative', 'Content', 'Landing pages'],
  },
  {
    title: 'Amplify',
    icon: FiRadio,
    when: 'Launch',
    desc: 'We launch and scale across online and offline touchpoints to reach the audiences that matter.',
    outputs: ['Media launch', 'Targeting', 'Daily monitoring'],
  },
  {
    title: 'Measure & optimise',
    icon: FiBarChart2,
    when: 'Ongoing',
    desc: 'We track performance continuously and refine every element to maximise your return.',
    outputs: ['Live reporting', 'A/B testing', 'Monthly review'],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, '0');

export default function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  // The step crossing the middle of the screen becomes the active one.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const ActiveIcon = steps[active].icon;

  return (
    <section className={styles.section} aria-labelledby="process-heading">
      <span className={styles.glow} aria-hidden="true" />

      <div className={styles.grid}>
        {/* Sticky side: heading, big number, progress */}
        <div className={styles.side}>
          <span className={styles.eyebrow}>Our process</span>
          <h2 id="process-heading" className={styles.title}>
            How we deliver <em>results.</em>
          </h2>
          <p className={styles.lead}>
            Five clear stages, one accountable team. You always know what is happening, what comes next and how it
            is performing.
          </p>

          <div className={styles.stage} aria-hidden="true">
            <div className={styles.bigNumWrap}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={active}
                  className={styles.bigNum}
                  initial={reduce ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={reduce ? undefined : { y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                >
                  {pad(active + 1)}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className={styles.stageMeta}>
              <span className={styles.stageIcon}>
                <ActiveIcon />
              </span>
              <span className={styles.stageName}>{steps[active].title}</span>
              <span className={styles.stageWhen}>{steps[active].when}</span>
            </div>
          </div>

          <div className={styles.progress} aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.title} className={`${styles.seg} ${i <= active ? styles.segOn : ''}`} />
            ))}
          </div>

          <Link href="/contact" className={styles.cta}>
            Start your project
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        {/* Steps */}
        <ol className={styles.list}>
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.title}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                className={`${styles.step} ${i === active ? styles.stepActive : ''}`}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease }}
              >
                <div className={styles.stepTop}>
                  <span className={styles.stepNum}>{pad(i + 1)}</span>
                  <span className={styles.stepWhen}>{step.when}</span>
                  <span className={styles.stepIcon}>
                    <Icon aria-hidden="true" />
                  </span>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                <ul className={styles.outputs} aria-label="What you get">
                  {step.outputs.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
