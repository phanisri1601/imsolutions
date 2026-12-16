'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight, FiPhone, FiPlus } from 'react-icons/fi';
import styles from './ServiceFAQ.module.css';

type Item = { question: string; answer: string };

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Service-page FAQ.
 * Desktop: question index on the left, large answer panel on the right.
 * Phones: the same list works as an accordion (answer opens under the question).
 */
export default function ServiceFAQ({ items, serviceName }: { items: Item[]; serviceName: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const reduce = useReducedMotion();
  const current = items[active];

  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.15 } };
  const rise = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };

  return (
    <section className={styles.section} aria-labelledby={`${id}-heading`}>
      <motion.header
        className={styles.head}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        {...inView}
      >
        <div>
          <motion.span variants={rise} className={styles.eyebrow}>
            Advertising FAQs
          </motion.span>
          <motion.h2 variants={rise} id={`${id}-heading`} className={styles.heading}>
            Questions we hear <em>most often.</em>
          </motion.h2>
        </div>
        <motion.p variants={rise} className={styles.lead}>
          Straight answers about {serviceName}: how it works, what it costs and when you will see results.
        </motion.p>
      </motion.header>

      <div className={styles.body}>
        {/* Question index */}
        <motion.ol
          className={styles.list}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          {...inView}
        >
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <motion.li key={item.question} variants={rise} className={`${styles.item} ${isActive ? styles.active : ''}`}>
                <button
                  type="button"
                  className={styles.q}
                  aria-expanded={isActive}
                  aria-controls={`${id}-answer`}
                  onClick={() => setActive(i)}
                >
                  <span className={styles.qNum}>{pad(i + 1)}</span>
                  <span className={styles.qText}>{item.question}</span>
                  <span className={styles.qIcon} aria-hidden="true">
                    <FiArrowRight className={styles.qArrow} />
                    <FiPlus className={styles.qPlus} />
                  </span>
                </button>
                {/* inline answer, shown only in the phone layout */}
                <div className={styles.inline} aria-hidden={!isActive}>
                  <div className={styles.inlineInner}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>

        {/* Answer panel (desktop) */}
        <motion.aside
          className={styles.panel}
          id={`${id}-answer`}
          aria-live="polite"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease }}
        >
          <span className={styles.glow} aria-hidden="true" />
          <div className={styles.panelTop}>
            <span className={styles.counter}>
              <b>{pad(active + 1)}</b> / {pad(items.length)}
            </span>
            <span className={styles.progress} aria-hidden="true">
              <span style={{ transform: `scaleX(${(active + 1) / items.length})` }} />
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className={styles.answer}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease }}
            >
              <h3 className={styles.aQ}>{current.question}</h3>
              <p className={styles.aText}>{current.answer}</p>
            </motion.div>
          </AnimatePresence>

          <div className={styles.help}>
            <div>
              <span className={styles.helpTitle}>Still have a question?</span>
              <span className={styles.helpText}>Talk to our team and get a clear answer.</span>
            </div>
            <div className={styles.helpActions}>
              <a href="tel:+918880564488" className={styles.call} aria-label="Call +91 888 056 4488">
                <FiPhone aria-hidden="true" />
              </a>
              <Link href="/contact" className={styles.ask}>
                Ask our team
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
