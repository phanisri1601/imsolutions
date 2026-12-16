'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './RelatedServices.module.css';

type Item = { slug: string; name: string; image: string };

const ease = [0.22, 1, 0.36, 1] as const;

export default function RelatedServices({ items, category }: { items: Item[]; category: 'online' | 'offline' }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kind = category === 'online' ? 'Online service' : 'Offline service';
  const allHref = category === 'online' ? '/services/online' : '/services/offline';

  // Floating preview follows the cursor over the list (mouse only).
  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview || reduce) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const toX = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3.out' });
    const toY = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = list.getBoundingClientRect();
      toX(e.clientX - r.left);
      toY(e.clientY - r.top);
    };
    list.addEventListener('pointermove', move);
    return () => list.removeEventListener('pointermove', move);
  }, [reduce]);

  const inView = reduce
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.15 } };
  const rise = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };

  return (
    <section className={styles.section} aria-labelledby="related-services-heading">
      <motion.header
        className={styles.head}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        {...inView}
      >
        <div>
          <motion.span variants={rise} className={styles.eyebrow}>
            Explore more
          </motion.span>
          <motion.h2 variants={rise} id="related-services-heading" className={styles.heading}>
            Services that work <em>well together.</em>
          </motion.h2>
        </div>
        <motion.div variants={rise}>
          <Link href={allHref} className={styles.all}>
            View all services
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.header>

      <div ref={listRef} className={styles.listWrap} onPointerLeave={() => setHovered(null)} data-gsap-skip>
      <motion.ul
        className={styles.list}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        {...inView}
      >
        {items.map((svc, i) => (
          <motion.li key={svc.slug} variants={rise} className={styles.item}>
            <Link
              href={`/services/${svc.slug}`}
              className={`${styles.row} ${hovered !== null && hovered !== i ? styles.dim : ''}`}
              onPointerEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
            >
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.thumb} aria-hidden="true">
                <Image src={encodeURI(svc.image)} alt="" fill sizes="96px" className={styles.thumbImg} />
              </span>
              <span className={styles.name}>{svc.name}</span>
              <span className={styles.kind}>{kind}</span>
              <span className={styles.arrow} aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>

        {/* cursor-following preview (desktop) */}
        <div
          ref={previewRef}
          className={`${styles.preview} ${hovered !== null ? styles.previewOn : ''}`}
          aria-hidden="true"
        >
          {items.map((svc, i) => (
            <span key={svc.slug} className={`${styles.previewImg} ${hovered === i ? styles.previewImgOn : ''}`}>
              <Image src={encodeURI(svc.image)} alt="" fill sizes="320px" className={styles.cover} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
