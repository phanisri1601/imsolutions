'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './IndustriesShowcase.module.css';

const INDUSTRIES = [
  {
    name: 'Automotive',
    image: '/aervice/34843754-92c9-4981-a003-a0dc0918ac21.png',
    text: 'Launch campaigns, dealer lead generation and test-drive bookings that move buyers from search to showroom.',
    tags: ['Launches', 'Dealer leads', 'Test drives'],
  },
  {
    name: 'Consumer Goods',
    image: '/clients-showcase/lifestyle.png',
    text: 'Brand stories, packaging and always-on social that keep products front of mind on shelf and online.',
    tags: ['Brand building', 'Social', 'Packaging'],
  },
  {
    name: 'Retail & E-commerce',
    image: '/clients-showcase/retail.png',
    text: 'Performance campaigns, product feeds and store promotions built to lift footfall and online sales.',
    tags: ['Shopping ads', 'Footfall', 'Conversions'],
  },
  {
    name: 'Real Estate & Infrastructure',
    image: '/clients-showcase/real-estate.png',
    text: 'Project launches, site-visit campaigns and outdoor media for Bengaluru’s leading developers.',
    tags: ['Project launch', 'Site visits', 'Outdoor'],
  },
  {
    name: 'Banking & Financial Services',
    image: encodeURI('/offline images/Advertisement in ATMs.png'),
    text: 'Trust-led communication and compliant campaigns that grow accounts, loans and card sign-ups.',
    tags: ['Acquisition', 'Trust', 'ATM media'],
  },
  {
    name: 'Healthcare & Wellness',
    image: '/clients-showcase/healthcare.png',
    text: 'Patient-first content, local search and reputation care for hospitals, clinics and wellness brands.',
    tags: ['Local search', 'Reputation', 'Content'],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function IndustriesShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  // Watch the section, not the clipped list: a fully clipped element never counts as "in view".
  const shown = useInView(sectionRef, { once: true, amount: 0.3 });
  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.2 } };

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="industries-heading">
      <motion.header
        className={styles.head}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        {...inView}
      >
        <div>
          <motion.span
            className={styles.eyebrow}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
          >
            Industries we serve
          </motion.span>
          <motion.h2
            id="industries-heading"
            className={styles.heading}
            variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
          >
            Deep experience across <em>every sector.</em>
          </motion.h2>
        </div>
        <motion.div
          className={styles.headSide}
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
        >
          <p>
            Since 2013 we have built brands and campaigns for businesses in more than a dozen industries. Every sector
            has its own buyers, rules and rhythm, and we plan around them.
          </p>
          <span className={styles.counter} aria-hidden="true">
            <b>{String(active + 1).padStart(2, '0')}</b> / {String(INDUSTRIES.length).padStart(2, '0')}
          </span>
        </motion.div>
      </motion.header>

      <motion.ul
        className={styles.panels}
        data-gsap-skip
        initial={reduce ? false : { clipPath: 'inset(0 0 100% 0 round 24px)' }}
        animate={shown ? { clipPath: 'inset(0 0 0% 0 round 24px)' } : undefined}
        transition={{ duration: 1.2, ease }}
      >
        {INDUSTRIES.map((ind, i) => {
          const isActive = i === active;
          return (
            <li
              key={ind.name}
              className={`${styles.panel} ${isActive ? styles.active : ''}`}
              onMouseEnter={() => setActive(i)}
            >
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isActive}
                aria-controls={`industry-${i}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className={styles.srOnly}>{ind.name}</span>
              </button>

              <Image
                src={ind.image}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className={styles.img}
              />
              <span className={styles.shade} aria-hidden="true" />

              {/* collapsed state: number + vertical name */}
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={styles.vertical} aria-hidden="true">
                {ind.name}
              </span>

              {/* expanded state */}
              <div className={styles.body} id={`industry-${i}`} aria-hidden={!isActive}>
                <h3 className={styles.name}>{ind.name}</h3>
                <p className={styles.text}>{ind.text}</p>
                <ul className={styles.tags}>
                  {ind.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link href="/clients" className={styles.link} tabIndex={isActive ? 0 : -1}>
                  See our work
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </motion.ul>
    </section>
  );
}
