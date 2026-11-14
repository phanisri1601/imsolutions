import Link from "next/link";
import FeaturedWork from "./FeaturedWork";
import PartnersSection from "./PartnersSection";
import CountUp from "./CountUp";
import IndustryFlipCard from "./IndustryFlipCard";
import styles from "./ClientsShowcase.module.css";

const bg = (filename: string) => `/clients-showcase/${filename}`;

const industries = [
  { label: "Real Estate", image: bg("real-estate.png") , description: "Project launches, site-visit campaigns and lead generation for residential and commercial developments." },
  { label: "Jewellery", image: bg("jewellery.png") , description: "Brand films, festive campaigns and showroom footfall drives that build trust and desire." },
  { label: "Healthcare", image: bg("healthcare.png") , description: "Patient-first communication, hospital branding and local search visibility, handled responsibly." },
  { label: "Retail", image: bg("retail.png") , description: "Store launches, seasonal promotions and omnichannel campaigns that turn attention into sales." },
  { label: "Technology", image: bg("technology.png") , description: "Positioning, product launches and B2B demand generation for software and tech brands." },
  { label: "Education", image: bg("education.png") , description: "Admissions campaigns, institutional branding and digital outreach for schools and universities." },
  { label: "Hospitality", image: bg("hospitality.png") , description: "Brand experiences, listings and booking campaigns for hotels, restaurants and resorts." },
  { label: "Lifestyle", image: bg("lifestyle.png") , description: "Social-first storytelling and creator-led campaigns for fashion, beauty and lifestyle brands." },
];

const clientStories = [
  {
    logo: "/clients/prestigegroup.png",
    name: "Prestige Group",
    text: "A long-standing real estate partner across brand campaigns and digital growth.",
  },
  {
    logo: "/clients/tatahousing.png",
    name: "Tata Housing",
    text: "Supporting brand consistency and digital presence across multiple project launches.",
  },
  {
    logo: "/clients/brigade.png",
    name: "Brigade Group",
    text: "Collaborating on integrated marketing for residential and commercial developments.",
  },
];

const stats = [
  { value: 2013, suffix: "", label: "Year Established" },
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 40, suffix: "+", label: "Satisfied Clients" },
  { value: 8, suffix: "", label: "Industries Served" },
];

export default function ClientsShowcase() {
  return (
    <div className={`${styles.showcase} site-flow`}>
      {/* 1. Hero — The Showcase */}
      <section data-bleed className={styles.hero} style={{ backgroundImage: `url(${bg("hero.png")})` }}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Our Clients</span>
          <h1 className={styles.heroTitle}>The Showcase</h1>
          <p className={styles.heroDesc}>Partnerships that inspire. Work that drives impact.</p>
        </div>
      </section>

      {/* 2. Industries We Serve */}
      <section className={`${styles.section} ${styles.sectionFlush}`}>
        <div className={styles.sectionInner}>
          <span className={styles.eyebrow}>Industries We Serve</span>
          <div className={styles.industriesGrid}>
            {industries.map((industry) => (
              <IndustryFlipCard
                key={industry.label}
                label={industry.label}
                image={industry.image}
                description={industry.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Work */}
      <section className={`${styles.section} ${styles.sectionFlush}`}>
        <div className={styles.sectionInner}>
          <FeaturedWork />
        </div>
      </section>



      {/* 5. Partnerships stats */}
      <section
        data-bleed
        className={styles.statsSection}
        style={{ backgroundImage: `url(${bg("stats-bg.png")})` }}
      >
        <div className={styles.sectionInner}>
          <span className={styles.eyebrow}>Partnerships That Create Impact</span>
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statBlock}>
                <div className={styles.statValue}>
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5b. Our Clients — logo marquee kept within the page width */}
      <PartnersSection contained />

      {/* 6. Let's Build Together — Final CTA */}
      <section data-bleed className={styles.ctaSection} style={{ backgroundImage: `url(${bg("cta-bg.png")})` }}>
        <div className={styles.sectionInner}>
          <div className={styles.ctaGrid}>
            <div>
              <h3 className={styles.ctaTitle}>Let&apos;s Build Something Extraordinary Together.</h3>
              <Link href="/contact" className={styles.ctaLink}>
                Let&apos;s Talk <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
