'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { FaCompass, FaLightbulb, FaPencilAlt, FaBullhorn, FaChartBar } from 'react-icons/fa';
import styles from './ProcessTimeline.module.css';

const steps = [
  {
    title: 'Understand',
    icon: FaCompass,
    desc: 'We dive into your business, audience, competitors and goals to uncover what truly drives growth.',
  },
  {
    title: 'Strategize',
    icon: FaLightbulb,
    desc: 'We build a clear, data-backed plan with the right channels, messaging and measurable targets.',
  },
  {
    title: 'Create',
    icon: FaPencilAlt,
    desc: 'Our creative team crafts campaigns, content and experiences that capture attention and connect.',
  },
  {
    title: 'Amplify',
    icon: FaBullhorn,
    desc: 'We launch and scale across online and offline touchpoints to reach the audiences that matter.',
  },
  {
    title: 'Measure & Optimize',
    icon: FaChartBar,
    desc: 'We track performance continuously and refine every element to maximise your return.',
  },
];

export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Our Process</span>
        <h2 className={styles.title}>How We Deliver Results</h2>
      </div>

      <div ref={ref} className={styles.timeline}>
        <div className={styles.rail} aria-hidden="true">
          <motion.div
            className={styles.railFill}
            style={{ scaleY: reduceMotion ? 1 : lineScale }}
          />
        </div>

        <ol className={styles.list}>
          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            const Icon = step.icon;
            return (
              <li key={step.title} className={`${styles.row} ${isLeft ? styles.rowLeft : styles.rowRight}`}>
                <motion.div
                  className={styles.dot}
                  initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.6 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  {i + 1}
                </motion.div>

                <motion.div
                  className={styles.card}
                  initial={reduceMotion ? false : { opacity: 0, x: isLeft ? -120 : 120 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={styles.cardIcon}>
                    <Icon />
                  </div>
                  <div>
                    <span className={styles.stepLabel}>Step {String(i + 1).padStart(2, '0')}</span>
                    <h3 className={styles.cardTitle}>{step.title}</h3>
                    <p className={styles.cardDesc}>{step.desc}</p>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
