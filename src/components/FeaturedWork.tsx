"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import styles from "./ClientsShowcase.module.css";

const slides = [
  {
    title: "Jewellery & Luxury Retail",
    image: "/clients-showcase/featured-jewellery.png",
    desc: "Crafting refined identities and digital campaigns for fine jewellery and luxury retail brands — from product storytelling to performance-driven visibility.",
  },
  {
    title: "Real Estate & Developers",
    image: "/clients-showcase/real-estate.png",
    desc: "Driving project launches, site visits and qualified leads for leading developers — through integrated brand campaigns, outdoor visibility and performance marketing.",
  },
];

export default function FeaturedWork() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (step: number) => {
    setDir(step);
    setIndex((i) => (i + step + slides.length) % slides.length);
  };

  const slide = slides[index];

  return (
    <>
      <div className={styles.featuredHead}>
        <span className={styles.eyebrow}>Featured Work</span>
        <div className={styles.featuredNav}>
          <button type="button" className={styles.navCircle} onClick={() => go(-1)} aria-label="Previous featured work">
            <FiArrowLeft />
          </button>
          <button type="button" className={styles.navCircle} onClick={() => go(1)} aria-label="Next featured work">
            <FiArrowRight />
          </button>
        </div>
      </div>
      <div className={styles.featuredViewport}>
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={slide.title}
            className={styles.featuredBody}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.featuredImage} style={{ backgroundImage: `url(${slide.image})` }} />
            <div className={styles.featuredContent}>
              <h3 className={styles.featuredTitle}>{slide.title}</h3>
              <p className={styles.featuredDesc}>{slide.desc}</p>
              <Link href="/services" className={styles.featuredLink}>
                Explore Our Services <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className={styles.featuredDots}>
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Show ${s.title}`}
            className={`${styles.featuredDot} ${i === index ? styles.featuredDotActive : ""}`}
            onClick={() => {
              setDir(i > index ? 1 : -1);
              setIndex(i);
            }}
          />
        ))}
      </div>
    </>
  );
}
