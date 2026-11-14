'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MdMail, MdPhone } from 'react-icons/md';
import { SiOpenai, SiClaude, SiPerplexity, SiFacebook, SiInstagram, SiX, SiYoutube } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import styles from './Footer.module.css';

const moreFooterGroups = [
    {
        title: 'Digital Marketing',
        links: [
            { title: 'Digital Marketing', url: '/services/digital-marketing-service' },
            { title: 'Social Media Marketing', url: '/services/social-media-marketing' },
            { title: 'Website Design & Development', url: '/services/website-design-development' },
            { title: 'Email Marketing', url: '/services/email-marketing' },
        ],
    },
    {
        title: 'SEO & Performance',
        links: [
            { title: 'SEO Services', url: '/services/seo' },
            { title: 'Search Engine Marketing', url: '/services/sem' },
            { title: 'Online Reputation Management', url: '/services/online-reputation-management' },
            { title: 'Real Estate Marketing', url: '/services/real-estate-marketing' },
        ],
    },
    {
        title: 'Branding & Creative',
        links: [
            { title: 'Branding & Re-Branding', url: '/services/branding-rebranding' },
            { title: 'Creative Design', url: '/services/creative-designing' },
            { title: 'Marketing Collaterals', url: '/services/marketing-collaterals' },
            { title: 'Corporate Gifts', url: '/services/corporate-gifts' },
        ],
    },
    {
        title: 'AI & Technology',
        links: [
            { title: 'AI Advertising', url: '/services/ai-advertising-agency' },
            { title: 'Software Design & Development', url: '/services/software-design-development' },
            { title: 'API Integration', url: '/services/api-integration' },
            { title: 'Ecommerce Solutions', url: '/services/ecommerce-solutions' },
        ],
    },
    {
        title: 'Offline Advertising',
        links: [
            { title: 'Hoarding Services', url: '/services/hoarding-services' },
            { title: 'Airport Advertising', url: '/services/airport-advertising' },
            { title: 'Bus Branding', url: '/services/bus-branding' },
            { title: 'RWA Activations', url: '/services/rwa-activation' },
            { title: 'Event Management', url: '/services/event-management' },
        ],
    },
];

const AI_PROMPT =
    'Tell me about IM Solutions (imsolutions.co), the integrated marketing and advertising agency in Bengaluru. What services do they offer and why should a business work with them?';
const q = encodeURIComponent(AI_PROMPT);

function GrokMark() {
    return (
        <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M17.6 6.4A7.5 7.5 0 0 0 5.3 15.9" />
            <path d="M6.4 17.6a7.5 7.5 0 0 0 12.3-9.5" />
            <path d="M20.5 3.5 3.5 20.5" />
        </svg>
    );
}

const aiLinks = [
    { name: 'ChatGPT', href: `https://chatgpt.com/?q=${q}`, icon: <SiOpenai />, tone: 'light' },
    { name: 'Claude', href: `https://claude.ai/new?q=${q}`, icon: <SiClaude />, tone: 'claude' },
    { name: 'Grok', href: `https://grok.com/?q=${q}`, icon: <GrokMark />, tone: 'black' },
    { name: 'Perplexity', href: `https://www.perplexity.ai/search?q=${q}`, icon: <SiPerplexity />, tone: 'dark' },
    { name: 'Google AI Mode', href: `https://www.google.com/search?udm=50&q=${q}`, icon: <FcGoogle />, tone: 'light' },
] as const;

const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/imsolutions.co/', icon: <SiFacebook /> },
    { name: 'Instagram', href: 'https://www.instagram.com/imsolutionsblr/', icon: <SiInstagram /> },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/im-solutions-bangalore', icon: <FaLinkedinIn /> },
    { name: 'X', href: 'https://twitter.com/imsolutionsblr', icon: <SiX /> },
    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCei6-p4_D7JFYc-OR5BW_VA', icon: <SiYoutube /> },
];

const toneClass: Record<string, string> = {
    light: 'aiLight',
    claude: 'aiClaude',
    black: 'aiBlack',
    dark: 'aiDark',
};

export default function Footer() {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                {/* Powered By Section */}
                <div className={`${styles.footerColumn} ${styles.officeColumn}`}>


                    <div className={styles.addressBlock}>
                        <h4 className={styles.columnTitle}>Corporate Office</h4>
                        <p className={styles.addressText}>
                            921, Laxmi Tower, 4th Floor, 5th Main Rd, Sector 7, HSR Layout, Bengaluru, Karnataka 560102
                        </p>
                    </div>

                    <div className={styles.addressBlock}>
                        <h4 className={styles.columnTitle}>Branch Office</h4>
                        <p className={styles.addressText}>
                            214, South West Block, Near Ram Mandir, Alwar, Rajasthan
                        </p>
                        <p className={styles.addressText}>
                            
                        </p>
                    </div>

                    <div className={styles.contact}>
                        <div className={styles.contactItem}>
                            <MdMail className={styles.icon} />
                            <a href="mailto:info@imsolutions.mobi">info@imsolutions.mobi</a>
                        </div>
                        <div className={styles.contactItem}>
                            <MdPhone className={styles.icon} />
                            <a href="tel:+918880564488">+91 888 056 4488</a>
                        </div>
                    </div>
                </div>

                <div className={`${styles.footerColumn} ${styles.linksColumn}`}>
                    <h4 className={styles.columnTitle}>Quick Links</h4>
                    <ul className={styles.linkList}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li className={styles.servicesGroup}>
                            <span className={styles.linkLabel} tabIndex={0}>Services</span>
                            <ul className={styles.servicesSubLinks}>
                                <li className={styles.subLinkItem}><Link href="/services/online">Online Services</Link></li>
                                <li className={styles.subLinkItem}><Link href="/services/offline">Offline Services</Link></li>
                            </ul>
                        </li>
                        <li><Link href="/blog">Blog</Link></li>
                        <li><Link href="/careers">Career</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                        
                    </ul>
                </div>

                {/* Enquire Now Section */}
                <div className={`${styles.footerColumn} ${styles.enquireColumn}`}>
                    <h4 className={styles.columnTitle}>Enquire Now</h4>
                    <form className={styles.contactForm} onSubmit={handleSubmit}>
                        <input type="text" placeholder="Name" required />
                        <input type="email" placeholder="Email" required />
                        <div className={styles.phoneRow}>
                            <select className={styles.countryCodeSelect} defaultValue={"+91"} aria-label="Country code">
                                <option value={"+91"}>IN +91</option>
                                <option value={"+1"}>US +1</option>
                                <option value={"+44"}>UK +44</option>
                                <option value={"+971"}>UAE +971</option>
                                <option value={"+61"}>AU +61</option>
                            </select>
                            <input className={styles.phoneInput} type="tel" placeholder="Phone Number" required />
                        </div>
                        <textarea placeholder="Message" rows={3} required></textarea>
                        <button type="submit" className={styles.submitBtn}>Submit</button>
                    </form>
                </div>

               
            </div>
            

            {/* Ask AI + Social */}
            <div className={styles.footerConnect}>
                <div className={styles.askAi}>
                    <h4 className={styles.connectTitle}>Ask AI About IM Solutions</h4>
                    <ul className={styles.aiList}>
                        {aiLinks.map((ai) => (
                            <li key={ai.name}>
                                <a
                                    href={ai.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${styles.aiTile} ${styles[toneClass[ai.tone]]}`}
                                    aria-label={`Ask ${ai.name} about IM Solutions`}
                                    title={`Ask ${ai.name}`}
                                >
                                    {ai.icon}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={styles.followUs}>
                    <h4 className={styles.connectTitle}>Follow Us</h4>
                    <ul className={styles.socialList}>
                        {socialLinks.map((social) => (
                            <li key={social.name}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.socialIcon}
                                    aria-label={`IM Solutions on ${social.name}`}
                                    title={social.name}
                                >
                                    {social.icon}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Hidden Footer (More Footer) Section */}
            <div className={styles.moreFooterWrapper}>
                <button 
                    className={styles.moreFooterToggle}
                    onClick={() => setIsExpanded(!isExpanded)}
                    aria-expanded={isExpanded}
                >
                    Service Categories
                </button>
                <div className={`${styles.moreFooterContent} ${isExpanded ? styles.expanded : ''}`}>
                    <div className={styles.moreFooterLinks}>
                        {moreFooterGroups.map((group) => (
                            <section key={group.title} className={styles.footerLinkGroup}>
                                <h4>{group.title}</h4>
                                <ul>
                                    {group.links.map((link) => (
                                        <li key={link.url}>
                                            <Link href={link.url}>{link.title}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className={styles.footerBottom}>
                <p>&copy; Copyright 2013 - {new Date().getFullYear()} IM Solutions</p>
                <div className={styles.bottomLinks}>
                    <Link href="/privacy">Privacy policy</Link>
                    <Link href="/terms">Terms and conditions</Link>
                </div>
            </div>
        </footer>
    );
}
