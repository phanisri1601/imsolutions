"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import type { BlogPost } from "@/data/blogPosts";
import styles from "./HomeBlogStack.module.css";

const HOLD = 6000; // ms each card stays in front
const ease = [0.22, 1, 0.36, 1] as const;

// the card motion measured from the reference: half-second ease-out, 30% drop
const MOVE = { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const };
const DROP = "30%";

/** Where a card sits, by its distance from the front one. */
const SLOTS = [
    { x: "0%", scale: 1, zIndex: 3, shade: 0 }, // front
    { x: "-24%", scale: 0.9, zIndex: 2, shade: 0.35 },
    { x: "-45%", scale: 0.8, zIndex: 1, shade: 0.6 },
];

function CardFace({ post, shade }: { post: BlogPost; shade: number }) {
    return (
        <>
            <span className={styles.media}>
                <Image src={post.image} alt="" fill sizes="(max-width: 900px) 70vw, 400px" className={styles.image} loading="eager" />
            </span>
            <span className={styles.cardBody}>
                <span className={styles.cardTag}>{post.tags?.[0] ?? "Article"}</span>
                <span className={styles.cardTitle}>{post.title}</span>
            </span>
            <span className={styles.shade} style={{ opacity: shade }} />
        </>
    );
}

/** Latest Insights: the story on the left, a looping 3D deck of its cards on the right. */
export default function HomeBlogStack({ posts }: { posts: BlogPost[] }) {
    const reduce = useReducedMotion();
    const sectionRef = useRef<HTMLElement | null>(null);
    const inView = useInView(sectionRef, { amount: 0.35 });
    // `from` is the slot the new front card left, so a copy of it can drop away there
    const [{ front, from, turn }, setDeck] = useState({ front: 0, from: 0, turn: 0 });
    const [paused, setPaused] = useState(false);

    const cards = posts.slice(0, 3);
    const count = cards.length;
    const running = !reduce && !paused && inView && count > 1;

    const show = (next: number) =>
        setDeck((d) => (next === d.front ? d : { front: next, from: (next - d.front + count) % count, turn: d.turn + 1 }));

    useEffect(() => {
        if (!running) return;
        const id = window.setTimeout(() => show((front + count - 1) % count), HOLD);
        return () => window.clearTimeout(id);
    });

    if (!count) return null;
    const post = cards[front];

    return (
        <section ref={sectionRef} data-bleed className={styles.section} aria-labelledby="home-blog-heading">
            <div className={styles.text}>
                <span className={styles.eyebrow}>Latest Insights</span>
                <h2 id="home-blog-heading" className={styles.heading}>
                    Ideas shaping marketing <em>right now.</em>
                </h2>

                <div className={styles.story} aria-live="polite">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: reduce ? 0 : -16 }}
                            transition={{ duration: 0.45, ease }}
                        >
                            <p className={styles.meta}>
                                {[post.date, post.readingTime].filter(Boolean).join(" · ")}
                            </p>
                            <h3 className={styles.title}>{post.title}</h3>
                            <p className={styles.excerpt}>{post.excerpt}</p>
                            <Link href={`/blog/${post.slug}`} className={styles.read}>
                                Read article <span aria-hidden="true">→</span>
                            </Link>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className={styles.controls}>
                    {cards.map((p, i) => (
                        <button
                            key={p.slug}
                            type="button"
                            aria-label={`Show ${p.title}`}
                            aria-current={i === front ? "true" : undefined}
                            className={styles.bar}
                            onClick={() => show(i)}
                        >
                            {i === front && (
                                <span
                                    key={`${front}-${running}`}
                                    className={running ? styles.fill : styles.full}
                                    style={{ animationDuration: `${HOLD}ms` }}
                                />
                            )}
                        </button>
                    ))}
                    <Link href="/blog" className={styles.all}>View all articles</Link>
                </div>
            </div>

            <div
                className={styles.stage}
                onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
                onPointerLeave={() => setPaused(false)}
            >
                {cards.map((p, i) => {
                    const slot = (i - front + count) % count;
                    const pos = SLOTS[slot];
                    const entering = slot === 0 && turn > 0 && !reduce;
                    return (
                        <motion.div
                            key={p.slug}
                            className={styles.cardWrap}
                            style={{ zIndex: pos.zIndex }}
                            initial={false}
                            // the new front card rises from below while it fades in
                            animate={
                                entering
                                    ? { x: [pos.x, pos.x], y: [DROP, "0%"], scale: [1, 1], opacity: [0, 1] }
                                    : { x: pos.x, y: "0%", scale: pos.scale, opacity: 1 }
                            }
                            transition={reduce ? { duration: 0 } : MOVE}
                        >
                            <Link
                                href={`/blog/${p.slug}`}
                                className={styles.card}
                                tabIndex={slot === 0 ? 0 : -1}
                                onClick={(e) => {
                                    if (slot === 0) return; // a card behind comes forward first
                                    e.preventDefault();
                                    show(i);
                                }}
                            >
                                <CardFace post={p} shade={pos.shade} />
                            </Link>
                        </motion.div>
                    );
                })}

                {/* copy of that card at its old place, dropping away */}
                {turn > 0 && !reduce && (
                    <motion.div
                        key={turn}
                        aria-hidden="true"
                        className={`${styles.cardWrap} ${styles.ghost}`}
                        style={{ zIndex: SLOTS[from].zIndex }}
                        initial={{ x: SLOTS[from].x, y: "0%", scale: SLOTS[from].scale, opacity: 1 }}
                        animate={{ y: DROP, opacity: 0 }}
                        transition={MOVE}
                    >
                        <span className={styles.card}>
                            <CardFace post={post} shade={SLOTS[from].shade} />
                        </span>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
