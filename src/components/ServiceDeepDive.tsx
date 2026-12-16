'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import type { DeepDiveContent, Heading } from '@/data/serviceDeepDive';
import styles from './ServiceDeepDive.module.css';
import { useDeepDiveEffects } from './useDeepDiveEffects';

const ease = [0.22, 1, 0.36, 1] as const;

const rise = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

function Title({ h }: { h: Heading }) {
  return (
    <>
      {h.text} <em>{h.accent}</em>
    </>
  );
}

export default function ServiceDeepDive({ content }: { content: DeepDiveContent }) {
  const { intro, stats, services, process, why, measure, choose } = content;
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  useDeepDiveEffects(rootRef, styles);
  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.15 } };

  return (
    <div className={styles.wrap} ref={rootRef}>
      {/* ── Intro + stats ── */}
      <section className={styles.intro} aria-labelledby="dd-intro-heading">
        <motion.div className={styles.introGrid} variants={group} {...inView}>
          <div>
            <motion.span variants={rise} className={styles.eyebrow}>
              {intro.eyebrow}
            </motion.span>
            <motion.h2 variants={rise} id="dd-intro-heading" className={styles.heading}>
              <Title h={intro.heading} />
            </motion.h2>
            <motion.div variants={rise} className={styles.introMedia} data-gsap-skip>
              <Image src={intro.image.src} alt={intro.image.alt} fill sizes="(max-width: 960px) 100vw, 45vw" className={styles.coverImg} />
            </motion.div>
          </div>
          <motion.div variants={rise} className={styles.introCopy}>
            {intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <ul className={styles.channels} aria-label={intro.tagsLabel}>
              {intro.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <ol className={styles.introPoints}>
              {intro.highlights.map((h, i) => (
                <li key={h.title}>
                  <span className={styles.introPointNum}>0{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className={styles.introCta}>
              <Link href="/contact" className={styles.introCtaBtn}>
                {intro.cta.label}
                <FiArrowUpRight aria-hidden="true" />
              </Link>
              <div className={styles.introCtaMeta}>
                <span>{intro.cta.note}</span>
                <a href="tel:+918880564488">+91 888 056 4488</a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.dl className={styles.stats} variants={group} {...inView}>
          {stats.map((s) => (
            <motion.div key={s.label} variants={rise} className={styles.stat}>
              <dt className={styles.statValue} data-gsap-count>{s.value}</dt>
              <dd className={styles.statLabel}>{s.label}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </section>

      {/* ── Services ── */}
      <section className={styles.block} aria-labelledby="dd-services-heading">
        <motion.header className={styles.blockHead} variants={group} {...inView}>
          <motion.span variants={rise} className={styles.eyebrow}>
            {services.eyebrow}
          </motion.span>
          <motion.h2 variants={rise} id="dd-services-heading" className={styles.heading}>
            <Title h={services.heading} />
          </motion.h2>
        </motion.header>

        <motion.ul className={styles.cards} variants={group} {...inView}>
          {services.items.map(({ icon: Icon, title, text, image }, i) => (
            <motion.li key={title} variants={rise} className={styles.card}>
              <div className={styles.cardMedia}>
                <div className={styles.cropFrame}>
                  <Image src={image} alt="" fill sizes="(max-width: 600px) 150vw, (max-width: 960px) 75vw, 50vw" className={styles.cardImg} />
                </div>
              </div>
              <div className={styles.cardTop}>
                <span className={styles.cardIcon}>
                  <Icon aria-hidden="true" />
                </span>
                <span className={styles.cardNum}>0{i + 1}</span>
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{text}</p>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* ── Process ── */}
      <section className={styles.block} aria-labelledby="dd-process-heading">
        <motion.header className={styles.blockHead} variants={group} {...inView}>
          <motion.span variants={rise} className={styles.eyebrow}>
            {process.eyebrow}
          </motion.span>
          <motion.h2 variants={rise} id="dd-process-heading" className={styles.heading}>
            <Title h={process.heading} />
          </motion.h2>
        </motion.header>

        <motion.div variants={rise} {...inView} className={styles.processMedia}>
          <Image src={process.image.src} alt={process.image.alt} fill sizes="100vw" className={styles.coverImg} />
        </motion.div>

        <motion.ol className={styles.process} variants={group} {...inView}>
          {process.steps.map((step, i) => (
            <motion.li key={step.title} variants={rise} className={styles.step}>
              {i < process.steps.length - 1 ? <span className={styles.stepFill} aria-hidden="true" /> : null}
              <span className={styles.stepNum}>{i + 1}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </section>

      {/* ── Why us (dark) ── */}
      <section className={styles.why} aria-labelledby="dd-why-heading" data-gsap="expand">
        <span className={styles.whyGlow} aria-hidden="true" />
        <motion.div className={styles.whyGrid} variants={group} {...inView}>
          <div>
            <motion.span variants={rise} className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
              {why.eyebrow}
            </motion.span>
            <motion.h2 variants={rise} id="dd-why-heading" className={`${styles.heading} ${styles.headingLight}`}>
              <Title h={why.heading} />
            </motion.h2>
            <motion.p variants={rise} className={styles.whyText}>
              {why.text}
            </motion.p>
            <motion.dl variants={rise} className={styles.whyFacts}>
              {why.facts.map((f) => (
                <div key={f.label} className={styles.whyFact}>
                  <dt data-gsap-count>{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </motion.dl>
            <motion.div variants={rise}>
              <Link href="/contact" className={styles.whyCta}>
                {why.cta}
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
          <div className={styles.whySide}>
            <motion.div variants={rise} className={styles.whyMedia}>
              <Image src={why.image.src} alt={why.image.alt} fill sizes="(max-width: 960px) 100vw, 40vw" className={styles.coverImg} />
            </motion.div>
            <motion.ul variants={rise} className={styles.advantages}>
              {why.points.map((a) => (
                <li key={a}>
                  <span className={styles.advCheck} aria-hidden="true">
                    <FiCheck />
                  </span>
                  {a}
                </li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </section>

      {/* ── Measure / coverage ── */}
      <section className={styles.block} aria-labelledby="dd-measure-heading">
        <motion.div className={styles.measureGrid} variants={group} {...inView}>
          <div>
            <motion.span variants={rise} className={styles.eyebrow}>
              {measure.eyebrow}
            </motion.span>
            <motion.h2 variants={rise} id="dd-measure-heading" className={styles.heading}>
              <Title h={measure.heading} />
            </motion.h2>
            <motion.p variants={rise} className={styles.lead}>
              {measure.lead}
            </motion.p>
            <motion.div variants={rise} className={styles.measureMedia}>
              <Image src={measure.image.src} alt={measure.image.alt} fill sizes="(max-width: 960px) 100vw, 45vw" className={styles.coverImg} />
            </motion.div>
          </div>
          <motion.div variants={rise} className={styles.measureCols}>
            {measure.columns.map(({ icon: Icon, title, items }) => (
              <div key={title} className={styles.measureCard}>
                <span className={styles.measureIcon}>
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <ul>
                  {items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Checklist + highlighted offer ── */}
      <section className={styles.block} aria-labelledby="dd-choose-heading">
        <motion.header className={styles.blockHead} variants={group} {...inView}>
          <motion.span variants={rise} className={styles.eyebrow}>
            {choose.eyebrow}
          </motion.span>
          <motion.h2 variants={rise} id="dd-choose-heading" className={styles.heading}>
            <Title h={choose.heading} />
          </motion.h2>
        </motion.header>

        <div className={styles.chooseGrid}>
          <motion.ol className={styles.checklist} variants={group} {...inView}>
            {choose.checklist.map((c, i) => (
              <motion.li key={c.title} variants={rise}>
                <span className={styles.checkNum}>0{i + 1}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <motion.aside variants={rise} {...inView} className={styles.startup}>
            <div className={styles.startupMedia}>
              <div className={styles.cropFrame}>
                <Image src={choose.aside.image} alt="" fill sizes="(max-width: 960px) 150vw, 50vw" className={styles.coverImg} />
              </div>
            </div>
            <span className={styles.startupTag}>{choose.aside.tag}</span>
            <h3>{choose.aside.title}</h3>
            <p>{choose.aside.text}</p>
            <Link href="/contact" className={styles.startupCta}>
              {choose.aside.cta}
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </motion.aside>
        </div>
      </section>
    </div>
  );
}
