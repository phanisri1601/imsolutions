import AboutHero from "@/components/AboutHero";
import AboutSection from "@/components/AboutSection";
import FeaturesCards from "@/components/FeaturesCards";
import MissionVision from "@/components/MissionVision";
import AboutCtaCards from "@/components/AboutCtaCards";
import FAQ from "@/components/FAQ";
import { aboutImage } from "@/lib/aboutImages";

export const metadata = {
  title: "About IM Solutions",
  description:
    "IM Solutions is an integrated marketing and advertising agency based in Bangalore, India. Founded in 2013, the company provides digital marketing, SEO, paid advertising, branding, creative strategy, AI advertising, and offline advertising solutions.",
  alternates: {
    canonical: "/about",
  },
};

const aboutFaqs = [
  {
    question: "What does IM Solutions do?",
    answer:
      "IM Solutions is a full-service branding, advertising, digital marketing, and technology agency based in Bangalore. We help businesses build strong brand identities, grow their online presence, and achieve measurable results through strategy, creativity, and innovation.",
  },
  {
    question: "How long has IM Solutions been in the industry?",
    answer:
      "IM Solutions was established in 2013 and works with businesses across a range of industries on marketing and advertising.",
  },
  {
    question: "What industries does IM Solutions serve?",
    answer:
      "We work with businesses across real estate, healthcare, education, hospitality, e-commerce, technology, retail, finance, and many more sectors — delivering tailored strategies for each industry's unique challenges.",
  },
  {
    question: "What makes IM Solutions different from other agencies?",
    answer:
      "Our 360° approach combines online and offline marketing under one roof. From SEO and social media to hoardings and event management, we deliver integrated campaigns that drive both brand awareness and lead generation.",
  },
  {
    question: "Does IM Solutions offer both online and offline marketing?",
    answer:
      "Yes. We provide a comprehensive suite of online services (SEO, SEM, social media, web development, app development) alongside offline services (bus branding, hoarding, BTL activation, event management, corporate training, and more).",
  },
  {
    question: "Where is IM Solutions located?",
    answer:
      "Our head office is located in Bangalore, Karnataka, India. We serve clients across India and internationally, adapting our strategies to local and global markets.",
  },
];

export default function AboutPage() {
  return (
    <main className="site-flow">
      <AboutHero />
      <AboutSection
        eyebrow="ABOUT"
        title="IM SOLUTIONS"
        subtitle="Every extraordinary brand begins with a belief."
        imageSrc={aboutImage("aboutt.jpeg")}
        description={[
          "Founded in 2013, IM Solutions is an integrated marketing and advertising agency based in Bangalore, India. The company provides digital marketing, SEO, paid advertising, branding, creative strategy, AI advertising, and offline advertising solutions.",
          "A belief that it can inspire, influence, and leave an enduring mark.",
         "At IM Solutions, we bring that belief to life through the perfect harmony of strategy, creativity, technology, and innovation. As a full-service branding, advertising, digital marketing, and technology agency, we help ambitious businesses become brands that people recognise, remember, and trust. Every identity we design, every website we develop, every story we tell, and every campaign we launch is guided by one purposeto create meaningful growth with measurable impact. Markets evolve, technologies change, and consumer expectations shift, which is why we continuously adapt our approach to help brands stay relevant, competitive, and built for long-term success.",
          "But brands built with purpose never lose their relevance.",
          "That is the future we buildevery single day.",
        ]}
      />
      <FeaturesCards />
      <MissionVision />
      <AboutCtaCards />
      <FAQ
        items={aboutFaqs}
        split={{
          eyebrow: "Frequently Asked Questions",
          heading: "Get Answers To Your Vision Or",
          headingAccent: "Our Services",
        }}
      />
    </main>
  );
}
