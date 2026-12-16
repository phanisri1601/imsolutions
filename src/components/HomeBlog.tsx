"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { BlogPost } from "@/data/blogPosts";
import styles from "./HomeBlog.module.css";

type Props = { posts: BlogPost[] };

const ease = [0.22, 1, 0.36, 1] as const;

const rise = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const group = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14 } },
};

/* image is uncovered from the bottom up as the card comes in */
const curtain = {
    hidden: { clipPath: "inset(100% 0 0 0)" },
    visible: { clipPath: "inset(0% 0 0 0)", transition: { duration: 1.1, ease } },
};

function Meta({ post }: { post: BlogPost }) {
    return (
        <div className={styles.meta}>
            {post.tags?.[0] && <span className={styles.tag}>{post.tags[0]}</span>}
            <span>{post.date}</span>
            {post.readingTime && (
                <>
                    <span className={styles.dot} aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                </>
            )}
        </div>
    );
}

export default function HomeBlog({ posts }: Props) {
    const reduce = useReducedMotion();
    const [lead, ...rest] = posts;
    if (!lead) return null;

    const inView = reduce
        ? {}
        : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

    return (
        <section className={styles.section} aria-labelledby="home-blog-heading">
            <motion.header className={styles.head} variants={group} {...inView}>
                <div>
                    <motion.span variants={rise} className={styles.eyebrow}>
                        Latest Insights
                    </motion.span>
                    <motion.h2 variants={rise} id="home-blog-heading" className={styles.heading}>
                        Ideas shaping marketing <em>right now.</em>
                    </motion.h2>
                </div>
                <motion.div variants={rise}>
                    <Link href="/blog" className={styles.allLink}>
                        View all articles
                        <span className={styles.allArrow} aria-hidden="true">→</span>
                    </Link>
                </motion.div>
            </motion.header>

            <motion.div className={styles.grid} variants={group} {...inView}>
                {/* Lead story */}
                <motion.article variants={rise} className={`${styles.card} ${styles.lead}`}>
                    <Link href={`/blog/${lead.slug}`} className={styles.cardLink}>
                        <motion.div variants={reduce ? undefined : curtain} className={styles.media}>
                            <Image
                                src={lead.image}
                                alt=""
                                fill
                                sizes="(max-width: 900px) 100vw, 55vw"
                                className={styles.image}
                            />
                            <span className={styles.badge}>Featured</span>
                        </motion.div>
                        <div className={styles.body}>
                            <Meta post={lead} />
                            <h3 className={styles.title}>
                                <span className={styles.titleText}>{lead.title}</span>
                            </h3>
                            <p className={styles.excerpt}>{lead.excerpt}</p>
                            <span className={styles.read}>
                                Read article
                                <span className={styles.readArrow} aria-hidden="true">→</span>
                            </span>
                        </div>
                    </Link>
                </motion.article>

                {/* Two side stories */}
                <div className={styles.side}>
                    {rest.map((post) => (
                        <motion.article key={post.slug} variants={rise} className={`${styles.card} ${styles.small}`}>
                            <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
                                <motion.div variants={reduce ? undefined : curtain} className={styles.media}>
                                    <Image
                                        src={post.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 900px) 100vw, 20vw"
                                        className={styles.image}
                                    />
                                </motion.div>
                                <div className={styles.body}>
                                    <Meta post={post} />
                                    <h3 className={styles.title}>
                                        <span className={styles.titleText}>{post.title}</span>
                                    </h3>
                                    <span className={styles.read}>
                                        Read article
                                        <span className={styles.readArrow} aria-hidden="true">→</span>
                                    </span>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
