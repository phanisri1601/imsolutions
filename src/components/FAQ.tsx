 'use client';

 import { useId, useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import styles from './FAQ.module.css';

export type FAQItem = {
    question: string;
    answer: string;
    details?: string[];
};

type FAQProps = {
    title?: string;
    items?: FAQItem[];
    /** No grey section background; transparent cards */
    variant?: 'default' | 'plain';
    /** Skip scroll-reveal stagger (faster on blog posts) */
    animated?: boolean;
    includeSchema?: boolean;
    /** Split questions into two side-by-side columns (4 left, 4 right) */
    twoColumn?: boolean;
    /** Heading block on the left, questions on the right */
    split?: {
        eyebrow: string;
        heading: string;
        headingAccent?: string;
        /** Short line under the heading */
        intro?: string;
        /** "Still have questions?" card under the heading */
        help?: { title: string; text: string; cta: string; href: string };
    };
    /** Numbered card style (service pages) */
    modern?: boolean;
};

/** General agency FAQs, used when a page has none of its own. */
export const DEFAULT_FAQS: FAQItem[] = [
        {
            question: 'What services does IM Solutions offer as a full-service marketing agency in Bangalore?',
            answer: 'IM Solutions is a full-service marketing and digital advertising agency in Bengaluru, offering brand strategy, performance marketing, SEO, AI advertising, and out-of-home media. Its online and offline capabilities can be brought together to support campaigns from planning through activation, depending on each business’s goals and requirements.',
            details: [
                'Performance and paid media: Google and Meta campaigns.',
                'Search and AI: SEO, AEO/GEO, and structured content.',
                'Integrated media: branding, events, and out-of-home advertising.',
            ],
        },
        {
            question: 'Why should businesses choose IM Solutions as their marketing agency in Bangalore?',
            answer: 'Businesses can consider IM Solutions for its experience since 2013, integrated digital advertising and offline activations, and transparent performance marketing approach. The agency brings strategy, creativity, technology, and media capabilities together, then scopes a solution around business objectives, audiences, and campaign requirements.',
            details: [
                'Integrated online and offline campaign capabilities.',
                'Services shaped around the brief and business objectives.',
                'Performance marketing with an emphasis on clear measurement.',
            ],
        },
        {
            question: 'How many years of experience does IM Solutions have in advertising and marketing?',
            answer: 'Founded in 2013, IM Solutions has more than a decade of experience in enterprise brand strategy, performance marketing, and advertising in Bengaluru, Karnataka. The company serves businesses across India, including organizations in sectors such as real estate, retail, and B2B, with services shaped to each brief.',
            details: [
                'Established in Bengaluru, Karnataka.',
                'Capabilities span brand strategy, performance marketing, and advertising.',
            ],
        },
        {
            question: 'What digital marketing services does IM Solutions provide for high-intent lead generation?',
            answer: 'IM Solutions provides digital marketing services including Google Search Ads, Meta performance marketing, technical SEO, and conversion-focused landing pages. Depending on the campaign scope, these services can support audience reach, lead acquisition, and measurement across digital touchpoints. Contact the team to discuss channels and goals.',
            details: [
                'Google Search and Meta advertising.',
                'Technical SEO and conversion-focused landing pages.',
                'Campaign scope is tailored to the objectives discussed.',
            ],
        },
        {
            question: 'How does IM Solutions help real estate developers generate qualified leads?',
            answer: 'IM Solutions helps real estate developers attract qualified buyer enquiries through localized campaign planning and audience targeting. Campaign work may also use negative keyword controls and CRM-connected lead handling where included in the agreed scope. The right approach depends on the property, audience, location, and enquiry process.',
            details: [
                'Localized campaign planning and audience selection.',
                'Negative keyword controls where suitable.',
                'Lead handling aligned to the agreed campaign scope.',
            ],
        },
        {
            question: 'Does IM Solutions provide SEO services to improve Google search rankings?',
            answer: 'Yes. IM Solutions provides SEO services covering technical website improvements, commercial on-page content planning, and relevant authority-building strategies to support stronger organic search visibility. Search performance depends on many factors and outcomes are not guaranteed. A review of the site and business goals can help prioritize practical work.',
            details: [
                'Technical website improvements.',
                'Commercial on-page content planning.',
                'Relevant authority-building strategies.',
            ],
        },
        {
            question: 'Does IM Solutions provide AI SEO, AEO, and GEO optimization services?',
            answer: 'IM Solutions offers AI search optimization services, including Answer Engine Optimization and Generative Engine Optimization. This work focuses on clear content, entity information, and structured data for conversational search experiences. Search platforms decide what is surfaced, so these practices support discoverability but cannot guarantee citations or rankings.',
            details: [
                'Answer Engine Optimization and Generative Engine Optimization.',
                'Clear, well-structured content and entity information.',
                'Structured data aligned with visible page content.',
            ],
        },
        {
            question: 'Which industries does IM Solutions specialize in?',
            answer: 'IM Solutions works with organizations in sectors including real estate, retail and luxury goods, healthcare, education, and B2B enterprise. Services can include digital advertising, search optimization, and brand activation, with the approach adapted to each organization’s audience, goals, sector requirements, and marketing context.',
            details: [
                'Real estate, retail, and luxury goods.',
                'Healthcare and education.',
                'B2B and enterprise organizations.',
            ],
        },
        {
            question: 'Does IM Solutions provide both online and offline advertising solutions?',
            answer: 'Yes. IM Solutions provides online and offline advertising services, combining digital campaigns such as Google and Meta advertising with out-of-home placements, airport branding, transit media, and experiential activations. Available channels and formats depend on location, audience, and the objectives agreed for each engagement.',
            details: [
                'Digital campaigns across search and social channels.',
                'Out-of-home, airport, and transit media.',
                'Experiential and brand activation options.',
            ],
        },
        {
            question: 'How can businesses get started with an audit or campaign at IM Solutions?',
            answer: 'Businesses can get started by contacting IM Solutions through the website enquiry form. Share your business goals, service interests, and campaign context so the team can review your enquiry and discuss suitable next steps. The team can then confirm which services and information are relevant to the request.',
            details: [
                'Describe your goals and service interests.',
                'Include relevant campaign context or constraints.',
                'Use the contact page to send an enquiry.',
            ],
        },
    ];

export default function FAQ({
    title = "ADVERTISING FAQs",
    items,
    variant = 'default',
    animated = true,
    includeSchema = false,
    twoColumn = false,
    split,
    modern = false,
}: FAQProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(split ? null : 0);
    const idPrefix = useId();

    const allFaqs: FAQItem[] = items ?? DEFAULT_FAQS;
    const faqs = twoColumn ? allFaqs.slice(0, 8) : allFaqs;
    const half = Math.ceil(faqs.length / 2);
    const faqSchema = includeSchema
        ? {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              '@id': 'https://www.imsolutions.co/#faq',
              mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: {
                      '@type': 'Answer',
                      text: [faq.answer, ...(faq.details ?? [])].join(' '),
                  },
              })),
          }
        : null;

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const sectionClass = variant === 'plain' ? `${styles.faq} ${styles.faqPlain}` : styles.faq;

    const faqItem = (faq: FAQItem, index: number) => (
        <div
            key={index}
            className={`${styles.faqItem} ${openIndex === index ? styles.open : ''}`}
        >
            <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                aria-controls={`${idPrefix}-faq-answer-${index}`}
                aria-expanded={openIndex === index}
            >
                {modern ? (
                    <span className={styles.qNum}>{String(index + 1).padStart(2, '0')}</span>
                ) : null}
                <span className={modern ? styles.qText : undefined}>{faq.question}</span>
                <span className={styles.icon}>
                    {openIndex === index ? <FaMinus /> : <FaPlus />}
                </span>
            </button>
            <div
                id={`${idPrefix}-faq-answer-${index}`}
                className={styles.faqAnswer}
                role="region"
                aria-hidden={openIndex !== index}
            >
                <div className={styles.faqAnswerInner}>
                    <p>{faq.answer}</p>
                    {faq.details?.length ? (
                        <ul>
                            {faq.details.map((detail) => (
                                <li key={detail}>{detail}</li>
                            ))}
                        </ul>
                    ) : null}
                </div>
            </div>
        </div>
    );

    const titleBlock = animated ? (
        <ScrollReveal delay={0.1}>
            <h2 className="section-title">{title}</h2>
        </ScrollReveal>
    ) : (
        <h2 className="section-title">{title}</h2>
    );

    if (split) {
        return (
            <section
                data-bleed
                className={`${styles.faqSplitSection} ${modern ? styles.faqModern : ''}`}
            >
                {faqSchema ? (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
                        }}
                    />
                ) : null}
                <div className={styles.faqSplit}>
                    <ScrollReveal direction="right" delay={0.1} className={styles.faqSplitLeft}>
                        <span className={styles.faqSplitEyebrow}>{split.eyebrow}</span>
                        <h2 className={styles.faqSplitHeading}>
                            {split.heading}
                            {split.headingAccent ? (
                                <>
                                    {' '}
                                    <span className={styles.faqSplitAccent}>{split.headingAccent}</span>
                                </>
                            ) : null}
                        </h2>
                        {split.intro ? <p className={styles.faqSplitIntro}>{split.intro}</p> : null}
                        {split.help ? (
                            <div className={styles.faqHelp}>
                                <span className={styles.faqHelpGlow} aria-hidden="true" />
                                <h3>{split.help.title}</h3>
                                <p>{split.help.text}</p>
                                <Link href={split.help.href} className={styles.faqHelpCta}>
                                    {split.help.cta}
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        ) : null}
                    </ScrollReveal>
                    <div className={styles.faqSplitList}>
                        {faqs.map((faq, index) =>
                            animated ? (
                                <ScrollReveal key={index} direction="left" delay={0.05 + index * 0.06}>
                                    {faqItem(faq, index)}
                                </ScrollReveal>
                            ) : (
                                faqItem(faq, index)
                            )
                        )}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className={sectionClass}>
            {faqSchema ? (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
                    }}
                />
            ) : null}
            <div className={`container ${twoColumn ? styles.twoColWrap : ''}`}>
                {titleBlock}

                {twoColumn ? (
                    <div className={`${styles.faqContainer} ${styles.faqTwoCol}`}>
                        {[faqs.slice(0, half), faqs.slice(half)].map((column, col) => (
                            <div key={col} className={styles.faqColumn}>
                                {column.map((faq, i) => {
                                    const index = col * half + i;
                                    return animated ? (
                                        <ScrollReveal
                                            key={index}
                                            direction={col === 0 ? 'right' : 'left'}
                                            delay={0.05 + i * 0.08 + col * 0.04}
                                        >
                                            {faqItem(faq, index)}
                                        </ScrollReveal>
                                    ) : (
                                        faqItem(faq, index)
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className={styles.faqContainer}>
                        {faqs.map((faq, index) =>
                            animated ? (
                                <ScrollReveal key={index} delay={0.05 + index * 0.04}>
                                    {faqItem(faq, index)}
                                </ScrollReveal>
                            ) : (
                                faqItem(faq, index)
                            )
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
