'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import GSAPScrollReveal from './GSAPScrollReveal';
import TextReveal from './TextReveal';
import styles from './Services.module.css';
import { serviceUrlMap } from '../data/services';
import { serviceData } from '../data/servicesData';

export default function FeatureServices() {
    const [page, setPage] = useState(0);

    const serviceSets = [[
        {
            name: 'Branding Re-Branding',
            image: '/offline images/Branding Re-Branding.png',
            description: serviceData['branding-rebranding'].description
        },
        {
            name: 'Event Management',
            image: '/offline images/Event Management.png',
            description: serviceData['event-management'].description
        },
        {
            name: 'Hoarding Services',
            image: '/offline images/Hoarding Services.png',
            description: serviceData['hoarding-services'].description
        }
    ], [
        {
            name: 'Advertising in Airports',
            image: '/offline images/Advertising in Airports.png',
            description: serviceData['airport-advertising'].description
        },
        {
            name: 'Bus Branding',
            image: '/offline images/Bus Branding.png',
            description: serviceData['bus-branding'].description
        },
        {
            name: 'Advertisements In Tech Parks',
            image: '/offline images/Advertisements In Tech Parks.png',
            description: serviceData['tech-park-ads'].description
        }
    ]];

    const featuredServices = serviceSets[page];
    const goTo = (next: number) => setPage((next + serviceSets.length) % serviceSets.length);

    const getServiceUrl = (service: string) => {
        return serviceUrlMap[service] || '/services';
    };

    return (
        <GSAPScrollReveal className={`${styles.services} ${styles.featuredServices}`} id="featured-services">
            <div className="container">
                <div className={styles.featuredHeader}>
                    <TextReveal as="h2" animateType="heading" className="section-title">
                        FEATURED SERVICES
                    </TextReveal>
                    <TextReveal as="p" animateType="paragraph" className={styles.subtitle}>
                        Specialized offline and experiential marketing solutions
                    </TextReveal>
                    <div className={styles.featuredNav}>
                        <button
                            type="button"
                            className={styles.featuredNavBtn}
                            onClick={() => goTo(page - 1)}
                            aria-label="Previous featured services"
                        >
                            <FiArrowLeft />
                        </button>
                        <span className={styles.featuredNavCount} aria-live="polite">
                            {page + 1} / {serviceSets.length}
                        </span>
                        <button
                            type="button"
                            className={styles.featuredNavBtn}
                            onClick={() => goTo(page + 1)}
                            aria-label="Next featured services"
                        >
                            <FiArrowRight />
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={page}
                    className={styles.servicesImageGrid}
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -60 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                    {featuredServices.map((service, index) => (
                        <Link
                            key={service.name}
                            href={getServiceUrl(service.name)}
                            className={`${styles.serviceImageTile} ${index === 0 ? styles.serviceImageTileLead : ''}`}
                            style={{ backgroundImage: `url("${service.image}")` }}
                        >
                            <span className={styles.serviceImageIndex} aria-hidden="true">
                                0{index + 1}
                            </span>
                            <span className={styles.serviceImageContent}>
                                <span className={styles.serviceImageLabel}>{service.name}</span>
                                <span className={styles.serviceImageDescription}>{service.description}</span>
                                <span className={styles.serviceImageAction} aria-hidden="true">
                                    Explore service <span>↗</span>
                                </span>
                            </span>
                        </Link>
                    ))}
                </motion.div>
                </AnimatePresence>
            </div>
        </GSAPScrollReveal>
    );
}
