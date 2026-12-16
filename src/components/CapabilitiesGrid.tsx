'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './CapabilitiesGrid.module.css';

const CAPABILITIES = [
  {
    title: 'Strategy',
    image: '/aervice/c075c89b-19d5-4dec-848a-889dfb74a554.png',
    text: 'Research, positioning and plans that give every campaign a clear direction.',
    href: '/services/online',
  },
  {
    title: 'Creative',
    image: '/aervice/a981681e-929c-4d59-bc8b-96860c3d1c19.png',
    text: 'Brand identities, campaigns and content that people notice and remember.',
    href: '/services/online',
  },
  {
    title: 'Digital & Technology',
    image: '/aervice/16b2eb51-d473-41a3-a6f9-4e7f529e8a0f.png',
    text: 'Websites, apps, SEO and performance marketing built to convert.',
    href: '/services/online',
  },
  {
    title: 'Media',
    image: '/aervice/ef983301-dfb4-4710-977a-4fd1d36b8e53.png',
    text: 'Planning and buying across print, radio, TV and digital channels.',
    href: '/services/offline',
  },
  {
    title: 'Outdoor',
    image: '/aervice/1a804cf6-7715-46f0-8249-05d6dbe2f75e.png',
    text: 'Hoardings, transit, airports and malls in the places your audience passes.',
    href: '/services/offline',
  },
  {
    title: 'Production & Experiences',
    image: '/aervice/47700efa-0d09-445c-940e-57d4e12a5432.png',
    text: 'Film, photography, events and activations that bring brands to life.',
    href: '/services/offline',
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function CapabilitiesGrid() {
  const reduce = useReducedMotion();
  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.15 } };
  const rise = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };

  return (
    <section className={styles.section} aria-labelledby="capabilities-heading">
      <motion.header
        className={styles.head}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        {...inView}
      >
        <div>
          <motion.span variants={rise} className={styles.eyebrow}>
            What we do
          </motion.span>
          <motion.h2 variants={rise} id="capabilities-heading" className={styles.heading}>
            Six capabilities, <em>one team.</em>
          </motion.h2>
        </div>
        <motion.p variants={rise} className={styles.lead}>
          Every service you need to build, launch and grow a brand, online and offline, planned together by one
          integrated team.
        </motion.p>
      </motion.header>

      <motion.ul
        className={styles.grid}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
        {...inView}
      >
        {CAPABILITIES.map((c, i) => (
          <motion.li key={c.title} variants={rise} className={styles.item}>
            <Link href={c.href} className={styles.card}>
              <span className={styles.media} aria-hidden="true">
                {/* oversized frame anchored bottom-right: shows only the photo side of the artwork */}
                <span className={styles.frame}>
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(max-width: 600px) 220vw, (max-width: 1024px) 110vw, 75vw"
                    className={styles.img}
                  />
                </span>
              </span>
              <span className={styles.shade} aria-hidden="true" />

              <span className={styles.top}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.arrow} aria-hidden="true">
                  <FiArrowUpRight />
                </span>
              </span>

              <span className={styles.bottom}>
                <span className={styles.title}>{c.title}</span>
                <span className={styles.text}>{c.text}</span>
                <span className={styles.rule} aria-hidden="true" />
              </span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
