'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import TextReveal from './TextReveal';
import styles from './FeatureRail.module.css';
import { serviceUrlMap } from '../data/services';
import { serviceData } from '../data/servicesData';

const SERVICES = [
    {
        name: 'Branding Re-Branding',
        image: '/offline images/Branding Re-Branding.png',
        description: serviceData['branding-rebranding'].description,
    },
    {
        name: 'Event Management',
        image: '/offline images/Event Management.png',
        description: serviceData['event-management'].description,
    },
    {
        name: 'Hoarding Services',
        image: '/offline images/Hoarding Services.png',
        description: serviceData['hoarding-services'].description,
    },
    {
        name: 'Advertising in Airports',
        image: '/offline images/Advertising in Airports.png',
        description: serviceData['airport-advertising'].description,
    },
    {
        name: 'Bus Branding',
        image: '/offline images/Bus Branding.png',
        description: serviceData['bus-branding'].description,
    },
    {
        name: 'Advertisements In Tech Parks',
        image: '/offline images/Advertisements In Tech Parks.png',
        description: serviceData['tech-park-ads'].description,
    },
];

const pad = (n: number) => String(n).padStart(2, '0');
const getServiceUrl = (service: string) => serviceUrlMap[service] || '/services';

// useLayoutEffect on the client, useEffect on the server (avoids the SSR warning)
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Featured Services — pinned horizontal rail:
 * while the section is pinned, scrolling down slides the row of cards to the left,
 * and a thin line along the bottom fills with progress. Phones get a swipeable row.
 */
export default function FeatureServices() {
    const prefersReducedMotion = useReducedMotion();
    const railRef = useRef<HTMLElement | null>(null);
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLUListElement | null>(null);
    const [distance, setDistance] = useState(0);
    const [isPinned, setIsPinned] = useState(true);

    // How far the row needs to travel, and whether to use the pinned version at all
    useIsoLayoutEffect(() => {
        const measure = () => {
            const pinned = window.innerWidth > 900 && !prefersReducedMotion;
            setIsPinned(pinned);
            if (trackRef.current && viewportRef.current) {
                setDistance(Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth));
            }
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [prefersReducedMotion]);

    const { scrollYProgress } = useScroll({ target: railRef, offset: ['start start', 'end end'] });
    const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
    const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section
            ref={railRef}
            data-bleed
            id="featured-services"
            className={`${styles.rail} ${isPinned ? styles.railPinned : ''}`}
            style={{ ['--n' as string]: SERVICES.length }}
        >
            <div className={styles.stick}>
                <div className={styles.head}>
                    <div>
                        <span className={styles.eyebrow}>What we do</span>
                        <TextReveal as="h2" animateType="heading" className={styles.title}>
                            Featured Services
                        </TextReveal>
                        <TextReveal as="p" animateType="paragraph" className={styles.subtitle}>
                            Specialized offline and experiential marketing solutions
                        </TextReveal>
                    </div>
                    <Link href="/services/offline" className={styles.all}>
                        All services <span className={styles.arrow} aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className={styles.viewport} ref={viewportRef}>
                    <motion.ul
                        ref={trackRef}
                        className={styles.track}
                        style={isPinned ? { x } : undefined}
                    >
                        {SERVICES.map((service, index) => (
                            <li key={service.name} className={styles.cell}>
                                <Link href={getServiceUrl(service.name)} className={styles.card}>
                                    <figure className={styles.fig}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={encodeURI(service.image)}
                                            alt={service.name}
                                            loading={index < 2 ? 'eager' : 'lazy'}
                                            draggable={false}
                                        />
                                    </figure>
                                    <div className={styles.cap}>
                                        <span className={styles.idx}>
                                            {pad(index + 1)} / {pad(SERVICES.length)}
                                        </span>
                                        <span className={styles.cardTitle}>{service.name}</span>
                                        <span className={styles.cardDesc}>{service.description}</span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </motion.ul>
                </div>

                {isPinned && (
                    <div className={styles.progress} aria-hidden="true">
                        <motion.i style={{ scaleX: progress }} />
                    </div>
                )}
            </div>
        </section>
    );
}
