'use client';

import Link from 'next/link';
import FAQ from '@/components/FAQ';
import styles from './OnlineServices.module.css';
import { useEffect, useRef, useState } from 'react';
import ServiceShowcase, { type ShowcaseService } from '@/components/ServiceShowcase';
import ServicesVolumeGrid from '@/components/ServicesVolumeGrid';
import ServicesHero from '@/components/ServicesHero';
import ServicesFlightHero from '@/components/ServicesFlightHero';

// Hero switch: true = new 3D scroll "flight" hero, false = the previous hero design (kept, not deleted)
const USE_FLIGHT_HERO = true;

const FLIGHT_VALUES = [
  { title: 'Strategy', text: 'Every campaign starts with a clear plan built around your goals.' },
  { title: 'Creativity', text: 'Ideas and design that make your brand impossible to ignore.' },
  { title: 'Execution', text: 'One team managing everything from planning through to launch.' },
  { title: 'Measurement', text: 'Clear reporting, so you always know what is working.' },
];

const FLIGHT_MARKS = [
  { kicker: 'Be found first', title: 'Search Engine Optimization', text: 'Rank where your customers are searching, with content and technical SEO built to last.' },
  { kicker: 'Every rupee measured', title: 'Performance Marketing', text: 'Google and Meta campaigns tuned for real leads, not just clicks.' },
  { kicker: 'Built to convert', title: 'Websites & Apps', text: 'Fast, beautiful websites engineered to turn visitors into customers.' },
  { kicker: 'Stay in the conversation', title: 'Social Media', text: 'Content and community that keep your brand part of the conversation.' },
];

const onlineImage = (filename: string) =>
  encodeURI(`/online services/${filename}`);

const onlineServices = [
  {
    title: 'Digital Marketing Service',
    slug: 'digital-marketing-service',
    image: encodeURI('/online services/Digital Marketing Service.png'),
  },
  {
    title: 'Search Engine Optimization',
    slug: 'seo',
    image: encodeURI('/online services/Search Engine Optimization.png'),
  },
  {
    title: 'Search Engine Marketing',
    slug: 'sem',
    image: encodeURI('/online services/Search Engine Marketing.png'),
  },
  {
    title: 'Online Reputation Management',
    slug: 'online-reputation-management',
    image: encodeURI('/online services/Online Reputation Management.png'),
  },
  {
    title: 'Website Designing and Development',
    slug: 'website-design-development',
    image: encodeURI('/online services/Web Designing And Development.png'),
  },
  {
    title: 'Social Media Optimization',
    slug: 'social-media-optimization',
    image: encodeURI('/online services/Social Media Optimization.png'),
  },
  {
    title: 'Social Media Marketing',
    slug: 'social-media-marketing',
    image: encodeURI('/online services/Social Media Marketing.png'),
  },
  {
    title: 'Software Design & Development',
    slug: 'software-design-development',
    image: encodeURI('/online services/Software Design and Development.png'),
  },
  {
    title: 'Geolocation Analytical SMS',
    slug: 'geolocation-sms',
    image: encodeURI('/online services/Geolocation Analytical SMS.png'),
  },
  {
    title: 'Creative Designing',
    slug: 'creative-designing',
    image: encodeURI('/online services/Creative Designing.png'),
  },
  {
    title: 'API Integration',
    slug: 'api-integration',
    image: encodeURI('/online services/API Integration.png'),
  },
  {
    title: 'Ecommerce Solutions',
    slug: 'ecommerce-solutions',
    image: encodeURI('/online services/Ecommerce Solutions.png'),
  },
  {
    title: 'Email Marketing',
    slug: 'email-marketing',
    image: encodeURI('/online services/Email Marketing.png'),
  },
  {
    title: 'Mobile Application Development',
    slug: 'mobile-app-development',
    image: encodeURI('/online services/Mobile Application Development.png'),
  },
  {
    title: 'Real Estate Online Marketing Service',
    slug: 'real-estate-marketing',
    image: encodeURI('/online services/Real Estate Online Marketing Service.png'),
  },
  {
    title: 'Display Advertisement',
    slug: 'display-advertisement',
    image: encodeURI('/online services/Display Advertisement.png'),
  },
  {
    title: 'Blog Articles',
    slug: 'blog-articles',
    image: encodeURI('/online services/Blog Articles.png'),
  },
  {
    title: 'Classified Portal Management',
    slug: 'classified-portal',
    image: encodeURI('/online services/Classified Portal Management.png'),
  },
  {
    title: 'Press Releases Services',
    slug: 'press-releases',
    image: encodeURI('/online services/Press Releases Services.png'),
  },
];

const popularImage = (filename: string) =>
  encodeURI(`/popular services/${filename}`);

const onlineShowcase: ShowcaseService[] = [
  {
    slug: 'digital-marketing-service',
    tag: 'Digital',
    title: 'Digital Marketing Service',
    description:
      'Build full-funnel digital campaigns that drive awareness, engagement, and measurable growth across Bangalore and beyond.',
    detail:
      'We plan, launch and optimise campaigns across search, social, display and email, so every rupee works toward one goal: qualified leads and sales you can track.',
    image: popularImage('digital services.png'),
    imageAlt: 'Laptop showing a marketing performance dashboard with Google, Meta, Instagram and LinkedIn icons',
    highlights: [
      'Social media & content marketing',
      'Lead generation campaigns',
      'Google & Meta ads management',
      'Email & WhatsApp marketing',
      'Analytics & conversion tracking',
      'Monthly performance reports',
    ],
    steps: ['Audit', 'Strategy', 'Launch', 'Optimise'],
  },
  {
    slug: 'seo',
    tag: 'SEO',
    title: 'Search Engine Optimization',
    description:
      'Improve organic visibility with data-led SEO, technical fixes, content strategy, and rankings that bring qualified traffic.',
    detail:
      'We fix what holds your site back, then build the content and authority that keep you ranking for the searches your customers actually make.',
    image: popularImage('Search Engine Optimization.png'),
    imageAlt: 'Magnifying glass over the word SEO beside a rising bar chart',
    highlights: [
      'Technical & on-page SEO audits',
      'Keyword & content strategy',
      'Local SEO & Google Business Profile',
      'Link building & digital PR',
      'Site speed & Core Web Vitals',
      'Rankings & traffic reporting',
    ],
    steps: ['Audit', 'Fix', 'Content', 'Authority'],
  },
  {
    slug: 'sem',
    tag: 'Paid Search',
    title: 'Search Engine Marketing',
    description:
      'Capture high-intent demand with targeted paid search campaigns optimized for leads, sales, and strong ROI.',
    detail:
      'Your ads appear when buyers are already searching. We tune keywords, bids and landing pages every week so your cost per lead keeps falling.',
    image: popularImage('Search Engine Marketing.png'),
    imageAlt: 'Laptop showing a search ad, with a megaphone and rising bar chart',
    highlights: [
      'Google Ads search & Performance Max',
      'Landing page optimisation',
      'Bid management & budget control',
      'Conversion tracking setup',
      'Remarketing campaigns',
      'ROI reporting',
    ],
    steps: ['Research', 'Build', 'Launch', 'Scale'],
  },
  {
    slug: 'online-reputation-management',
    tag: 'ORM',
    title: 'Online Reputation Management',
    description:
      'Protect and strengthen your brand online with proactive monitoring, reviews management, and trust-building content.',
    detail:
      'We watch what people say about you across Google, social media and review sites, respond quickly, and build a steady stream of positive reviews.',
    image: popularImage('Online Reputation Management.png'),
    imageAlt: 'Laptop showing a 4.7-star reputation overview with review ratings',
    highlights: [
      'Review monitoring & response',
      'Brand sentiment tracking',
      'Review generation from happy customers',
      'Negative content suppression',
      'Crisis & reputation recovery',
      'Monthly reputation reports',
    ],
    steps: ['Monitor', 'Respond', 'Improve', 'Protect'],
  },
];

export default function OnlineServicesPage() {


  // featured: top 5 priority services
  const featured = [
    {
      title: 'Digital Marketing Service',
      slug: 'digital-marketing-service',
      img1: '/services/pro-feature-1-left.svg',
      img2: '/services/pro-feature-1-right.svg',
    },
    {
      title: 'Search Engine Optimization',
      slug: 'seo',
      img1: '/services/pro-feature-2-left.svg',
      img2: '/services/pro-feature-2-right.svg',
    },
    {
      title: 'Search Engine Marketing',
      slug: 'sem',
      img1: '/services/pro-feature-3-left.svg',
      img2: '/services/pro-feature-3-right.svg',
    },
    {
      title: 'Online Reputation Management',
      slug: 'online-reputation-management',
      img1: '/services/pro-feature-4-left.svg',
      img2: '/services/pro-feature-4-right.svg',
    },
    {
      title: 'Social Media Marketing',
      slug: 'social-media-marketing',
      img1: '/services/pro-feature-5-left.svg',
      img2: '/services/pro-feature-5-right.svg',
    },
  ];



  const [active, setActive] = useState<number | null>(null);
  const featuredRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [imageTopLeft, setImageTopLeft] = useState<number | null>(null);
  const [imageTopRight, setImageTopRight] = useState<number | null>(null);
  const [imageLeft, setImageLeft] = useState<number | null>(null);
  const [imageRight, setImageRight] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMobile = () => setIsMobile(mobileQuery.matches);
    const syncReduceMotion = () => setReduceMotion(reduceMotionQuery.matches);

    syncMobile();
    syncReduceMotion();

    mobileQuery.addEventListener('change', syncMobile);
    reduceMotionQuery.addEventListener('change', syncReduceMotion);

    return () => {
      mobileQuery.removeEventListener('change', syncMobile);
      reduceMotionQuery.removeEventListener('change', syncReduceMotion);
    };
  }, []);

  const handleEnter = (i: number) => {
    setActive(i);
    if (featuredRef.current && itemRefs.current[i]) {
      const containerRect = featuredRef.current.getBoundingClientRect();
      const itemRect = itemRefs.current[i]!.getBoundingClientRect();
      const centerY = itemRect.top - containerRect.top + itemRect.height / 2;

      // compute left/right positions so images sit near the left/right edges
      const imgW = 280; // matches CSS image width
      const imgH = 280;
      const inset = 32; // how far from the container edge the image should sit

      // pin images near the edges
      let leftPos = inset;
      let rightPos = containerRect.width - imgW - inset;

      // vertical offset: left slightly above, right slightly below
      const offsetY = 50;
      let leftTop = centerY - offsetY;
      let rightTop = centerY + offsetY;

      // clamp positions to container bounds (so images don't overflow)
      leftPos = Math.max(8, leftPos);
      rightPos = Math.min(containerRect.width - imgW - 8, rightPos);

      const minTop = imgH / 2 + 8;
      const maxTop = containerRect.height - imgH / 2 - 8;
      leftTop = Math.min(Math.max(leftTop, minTop), maxTop);
      rightTop = Math.min(Math.max(rightTop, minTop), maxTop);

      setImageTopLeft(leftTop);
      setImageTopRight(rightTop);
      setImageLeft(leftPos);
      setImageRight(rightPos);
    }
  };

  const handleLeave = () => {
    setActive(null);
    setImageTopLeft(null);
    setImageTopRight(null);
    setImageLeft(null);
    setImageRight(null);
  };

  const faqs = [
    {
      question: 'What is digital marketing and how can it help my business?',
      answer: 'Digital marketing encompasses all online marketing activities including SEO, social media marketing, content marketing, and paid advertising. It helps your business reach targeted audiences, increase brand awareness, drive website traffic, and generate qualified leads with measurable ROI.'
    },
    {
      question: 'How long does it take to see results from digital marketing?',
      answer: 'Results vary by strategy. Paid campaigns (PPC, SEM) can show immediate results within days. Organic strategies (SEO, content marketing) typically take 3-6 months to show significant results. We focus on long-term sustainable growth while delivering early wins through strategic planning.'
    },
    {
      question: 'Which digital marketing channels should I focus on?',
      answer: 'The best channels depend on your target audience and business goals. Social media works great for brand awareness, SEO for organic traffic, SEM for immediate conversions, and email marketing for customer retention. We analyze your audience and recommend an optimal mix of channels for maximum impact.'
    },
    {
      question: 'What is the difference between SEO and SEM?',
      answer: 'SEO (Search Engine Optimization) focuses on organic search results through content optimization and technical improvements. SEM (Search Engine Marketing) includes paid search advertising. Both are valuableSEO provides long-term results while SEM offers immediate visibility. A combination strategy often works best.'
    },
    {
      question: 'How do you measure the success of digital marketing campaigns?',
      answer: 'We track KPIs including website traffic, conversion rates, cost-per-acquisition, ROI, engagement metrics, leads generated, and sales revenue. Custom dashboards provide real-time performance data so you can see exactly how your investment is performing and make informed decisions.'
    },
    {
      question: 'Why is social media marketing important?',
      answer: 'Social media reaches billions of users where they spend significant time. It builds brand community, improves customer engagement, drives website traffic, and provides valuable customer insights. Consistent social presence strengthens brand authority and creates loyal customer relationships.'
    },
    {
      question: 'What services do you offer for website design and development?',
      answer: 'We provide website design, responsive development, e-commerce solutions, API integration, performance optimization, and ongoing maintenance. Our websites are SEO-friendly, mobile-optimized, and designed to convert visitors into customers while providing excellent user experiences.'
    },
    {
      question: 'How important is content marketing?',
      answer: 'Content marketing is crucial for establishing authority, improving SEO rankings, and providing value to your audience. Quality content attracts organic traffic, builds trust, educates prospects, and supports other marketing channels. We create strategic content that aligns with your business goals and audience needs.'
    },
    {
      question: 'Can I integrate digital marketing with offline advertising?',
      answer: 'Absolutely! Integrated marketing campaigns combining online and offline tactics create powerful synergies. QR codes, unique coupon codes, and retargeting campaigns bridge online-offline gaps. We create cohesive campaigns where each channel amplifies the others for maximum impact and ROI.'
    }
  ];

  return (
    <div className={`${styles.container} site-flow`}>
      {USE_FLIGHT_HERO ? (
        <ServicesFlightHero
          images={onlineServices.map((s) => ({ src: s.image, alt: s.title }))}
          eyebrow="Creative solutions"
          title="Every brand needs a digital edge."
          titleAccent="We build it."
          description="At IM Solutions, we combine strategy, creativity and technology to deliver online services that grow your brand, drive leads and leave a lasting impact."
          ctaLabel="Explore online services"
          ctaHref="#services-listing"
          marks={FLIGHT_MARKS}
          values={FLIGHT_VALUES}
        />
      ) : (
        <ServicesHero
          eyebrow="CREATIVE SOLUTIONS"
          headingBlack="Every brand needs
  a digital edge."
          headingRed="We build it."
          description="At IM Solutions, we combine strategy, creativity and technology to deliver online services that grow your brand, drive leads and leave a lasting impact."
          ctaLabel="EXPLORE ONLINE SERVICES"
          ctaHref="#services-listing"
        />
      )}

      <ServiceShowcase
        eyebrow="Services"
        title="How we help you"
        titleAccent="grow."
        intro="Four core online services that work together to bring the right people to your brand and turn them into customers."
        services={onlineShowcase}
      />

      <section id="services-listing" className={styles.servicesListing}>
        <div className={styles.sectionTitleWrapper}>
          <h2 className={styles.sectionTitle}>Online Services</h2>
        </div>
        <ServicesVolumeGrid mediaType="image" services={onlineServices} />
      </section>

      <FAQ variant="plain" twoColumn title="ONLINE SERVICES FAQs" items={faqs} />
    </div>
  );
}
