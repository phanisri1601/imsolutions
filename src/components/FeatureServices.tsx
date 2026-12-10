import Link from 'next/link';
import type React from 'react';
import { Reveal } from './Reveal';
import styles from './FeatureServices.module.css';
import { serviceUrlMap } from '../data/services';

type Featured = {
    title: string;
    href: string;
    image: string;
    description: string;
    services: { label: string; key: string }[];
};

// AI advertising has its own homepage section, so the featured row covers
// strategy, digital and offline reach.
const FEATURED: Featured[] = [
    {
        title: 'Brand Strategy & Identity',
        href: serviceUrlMap['Branding Re-Branding'],
        image: '/offline images/Branding Re-Branding.png',
        description: 'Positioning, identity and messaging that give every channel one clear voice.',
        services: [
            { label: 'Branding & Re-Branding', key: 'Branding Re-Branding' },
            { label: 'Creative Design', key: 'Creative Designing' },
            { label: 'Marketing Collaterals', key: 'Marketing Collaterals' },
            { label: 'Start-up Marketing', key: 'Marketing Services for Start-ups' },
        ],
    },
    {
        title: 'Digital & Performance Marketing',
        href: serviceUrlMap['Digital Marketing Service'],
        image: '/new-online-services/Digital Marketing Service.png',
        description: 'Search, social and paid media planned around qualified leads, not vanity metrics.',
        services: [
            { label: 'SEO', key: 'Search Engine Optimization' },
            { label: 'Google & Meta Ads', key: 'Search Engine Marketing' },
            { label: 'Social Media', key: 'Social Media Marketing' },
            { label: 'Websites', key: 'Website Designing and Development' },
        ],
    },
    {
        title: 'Offline & Out-of-Home',
        href: serviceUrlMap['Hoarding Services'],
        image: '/offline images/Hoarding Services.png',
        description: 'Hoardings, airports, transit and activations that put the brand in the real world.',
        services: [
            { label: 'Hoardings', key: 'Hoarding Services' },
            { label: 'Airport Advertising', key: 'Advertising in Airports' },
            { label: 'Bus Branding', key: 'Bus Branding' },
            { label: 'RWA Activations', key: 'RWA Activation' },
        ],
    },
];

export default function FeatureServices() {
    return (
        <section className={styles.section} id="featured-services" aria-labelledby="featured-heading">
            <div className="container">
                <Reveal className={styles.header}>
                    <div>
                        <span className="ims-eyebrow">Featured Services</span>
                        <h2 id="featured-heading" className="ims-heading">
                            Where clients bring us in first.
                        </h2>
                    </div>
                    <div className={styles.headerAside}>
                        <p className="ims-lead">
                            Strategy, digital and offline reach, planned together so every channel pulls in the
                            same direction.
                        </p>
                        <Link href="/services" className={styles.allLink}>
                            View all services <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </Reveal>

                <ul className={styles.grid} data-reveal="stagger">
                    {FEATURED.map((item, index) => (
                        <li key={item.title} className={styles.card} style={{ '--i': index } as React.CSSProperties}>
                            <Link href={item.href} className={styles.media} tabIndex={-1} aria-hidden="true">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={encodeURI(item.image)} alt="" className={styles.image} loading="lazy" />
                                <span className={styles.number}>0{index + 1}</span>
                            </Link>

                            <div className={styles.body}>
                                <h3 className={styles.title}>
                                    <Link href={item.href} className={styles.titleLink}>
                                        {item.title}
                                    </Link>
                                </h3>
                                <p className={styles.description}>{item.description}</p>

                                <ul className={styles.tags} aria-label={`${item.title} services`}>
                                    {item.services.map((s) => (
                                        <li key={s.key}>
                                            <Link href={serviceUrlMap[s.key] ?? '/services'} className={styles.tag}>
                                                {s.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                <Link href={item.href} className={styles.explore} aria-label={`Explore ${item.title}`}>
                                    Explore service
                                    <span className={styles.exploreIcon} aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
