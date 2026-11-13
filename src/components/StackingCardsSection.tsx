'use client';

import Link from 'next/link';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { useEffect, useRef } from 'react';
import styles from './StackingCardsSection.module.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export type StackCard = {
  title: string;
  slug: string;
  description: string;
  tag: string;
  number: number;
  image: string;
  highlights?: string[];
};

type Props = {
  cards: StackCard[];
};

export default function StackingCardsSection({ cards }: Props) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (reduceMotion) return;

    const section = sectionRef.current;
    const cardEls = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    if (!section || cardEls.length === 0) return;

    const ctx = gsap.context(() => {
      cardEls.forEach((el, i) => {
        gsap.set(el, {
          y: i === 0 ? 0 : '100vh',
          yPercent: 0,
          zIndex: i + 1,
          scale: 1,
          willChange: 'transform',
        });
      });

      const stickyEl = section.querySelector(`.${styles.sticky}`) as Element | null;
      if (!stickyEl) return;

      const segments = Math.max(1, cardEls.length - 1);
      const segmentScroll = 110;
      const releaseBuffer = 35;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stickyEl,
          start: 'center center',
          end: `+=${segments * segmentScroll + releaseBuffer}%`,
          scrub: 1,
          pin: stickyEl,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 1; i < cardEls.length; i += 1) {
        const current = cardEls[i];
        const previous = cardEls[i - 1];

        tl.to(
          current,
          {
            yPercent: 0,
            y: 0,
            duration: 1,
          },
          i - 1
        );

        tl.to(
          previous,
          {
            scale: 0.97,
            duration: 1,
          },
          i - 1
        );
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, [reduceMotion, cards]);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>SERVICES</div>
          <h2 className={styles.title}>How We Help You Grow</h2>
        </div>

        <div className={styles.stackArea} style={{ height: `${(cards.length - 1) * 110 + 140}vh` }}>
          <div className={styles.sticky}>
            <div className={styles.stackViewport}>
              {cards.map((c, i) => (
                <div
                  key={c.slug}
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                  className={styles.card}
                >
                  <div className={styles.cardInner}>
                    <div className={styles.textContent}>
                      <span className={styles.tag}>{c.tag}</span>
                      <h3 className={styles.cardTitle}>{c.title}</h3>
                      <p className={styles.cardDesc}>{c.description}</p>
                      {c.highlights && c.highlights.length > 0 && (
                        <ul className={styles.highlights}>
                          {c.highlights.map((h) => (
                            <li key={h}>
                              <span className={styles.check} aria-hidden>
                                <FiCheck />
                              </span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                      <Link href={`/services/${c.slug}`} className={styles.cta}>
                        Get Started <FiArrowUpRight aria-hidden />
                      </Link>
                    </div>
                    <div className={styles.media} aria-hidden>
                      <img src={c.image} alt="" className={styles.mediaImage} loading="lazy" decoding="async" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
