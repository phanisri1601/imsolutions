import type { IconType } from 'react-icons';
import {
  FiAward,
  FiMapPin,
  FiMousePointer,
  FiPieChart,
  FiBarChart2,
  FiCode,
  FiCompass,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiMonitor,
  FiSearch,
  FiSettings,
  FiTarget,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';

/**
 * Extra detail sections shown on some service pages
 * (/services/[slug]). Content adapted from the live imsolutions.co pages.
 * Headings are split into a plain part and a red italic accent.
 */

export type Heading = { text: string; accent: string };
type Media = { src: string; alt: string };

export type DeepDiveContent = {
  intro: {
    eyebrow: string;
    heading: Heading;
    image: Media;
    paragraphs: string[];
    tagsLabel: string;
    tags: string[];
    /** Short "what you get" points shown under the tags */
    highlights: { title: string; text: string }[];
    cta: { label: string; note: string };
  };
  stats: { value: string; label: string }[];
  services: {
    eyebrow: string;
    heading: Heading;
    items: { icon: IconType; title: string; text: string; image: string }[];
  };
  process: {
    eyebrow: string;
    heading: Heading;
    image: Media;
    steps: { title: string; text: string }[];
  };
  why: {
    eyebrow: string;
    heading: Heading;
    text: string;
    image: Media;
    points: string[];
    /** Small highlight cards under the text */
    facts: { value: string; label: string }[];
    cta: string;
  };
  measure: {
    eyebrow: string;
    heading: Heading;
    lead: string;
    image: Media;
    columns: { icon: IconType; title: string; items: string[] }[];
  };
  choose: {
    eyebrow: string;
    heading: Heading;
    checklist: { title: string; text: string }[];
    aside: { tag: string; title: string; text: string; cta: string; image: string };
  };
};

const img = (path: string) => encodeURI(path);

export const serviceDeepDive: Record<string, DeepDiveContent> = {
  'digital-marketing-service': {
    intro: {
      eyebrow: 'Digital marketing in Bangalore',
      heading: { text: 'A full-service partner for', accent: 'digital growth.' },
      image: {
        src: img('/popular services/digital services.png'),
        alt: 'Laptop with a marketing dashboard surrounded by Google, Meta, Instagram and LinkedIn icons',
      },
      paragraphs: [
        'IM Solutions is a full-service digital marketing and advertising company with solutions for businesses across industries. With more than a decade of experience, we build every strategy on research and the right mix of channels for your audience.',
        'Customers are at the centre of everything we do. We aim for complete satisfaction and long-term retention, so every engagement is customised, communication stays open and your feedback shapes the work.',
      ],
      tagsLabel: 'Advertising channels we manage',
      tags: ['Google Ads', 'Pay Per Click', 'Mobile App Ads', 'Display Ads', 'Video Ads', 'Search Ads'],
      highlights: [
        { title: 'One connected plan', text: 'Search, social, paid ads and email working toward the same goal, not as separate campaigns.' },
        { title: 'Spend that is accountable', text: 'Every rupee tracked to leads and sales, with weekly reports you can actually read.' },
        { title: 'A team that adapts', text: 'We test, learn and shift budget to what works as your market responds.' },
      ],
      cta: { label: 'Book a strategy call', note: 'Free 30-minute consultation' },
    },
    stats: [
      { value: 'Since 2013', label: 'Building brands online' },
      { value: '360°', label: 'Marketing across every platform' },
      { value: 'Weekly', label: 'Reports on what is working' },
      { value: 'Custom', label: 'Pricing, never a fixed package' },
    ],
    services: {
      eyebrow: 'Our digital marketing services',
      heading: { text: 'Everything your brand needs to', accent: 'grow online.' },
      items: [
        {
          icon: FiAward,
          title: 'Industry-leading experts',
          image: img('/online services/Creative Designing.png'),
          text: 'An in-house team that never compromises on expertise, experienced across a diverse client base and the market realities of many industries.',
        },
        {
          icon: FiGlobe,
          title: '360° marketing',
          image: img('/online services/Social Media Marketing.png'),
          text: 'Responsive ads for every device and platform: social media, websites and e-commerce, backed by SEO, social media marketing, visitor tracking and brand image work.',
        },
        {
          icon: FiBarChart2,
          title: 'Reports & result analysis',
          image: img('/online services/Display Advertisement.png'),
          text: 'Weekly reports in an easy-to-read format that show how each strategy performed over time, so you always know where your budget is going.',
        },
        {
          icon: FiTrendingUp,
          title: 'Strategy implementation',
          image: img('/online services/Web Designing And Development.png'),
          text: 'Plans rolled out across platforms to lift traffic and sales. We test in the market first, read the response, then scale what works.',
        },
        {
          icon: FiCompass,
          title: 'Digital marketing strategy',
          image: img('/popular services/Search Engine Optimization.png'),
          text: 'We study what your business needs and build a strategy, in line with current trends, that is designed to deliver measurable ROI.',
        },
        {
          icon: FiMonitor,
          title: 'Paid media across channels',
          image: img('/popular services/Search Engine Marketing.png'),
          text: 'Google Ads, pay per click, mobile app, display, video and search ads, planned together so every channel supports the same goal.',
        },
      ],
    },
    process: {
      eyebrow: 'How we work',
      heading: { text: 'Four steps to a campaign that', accent: 'performs.' },
      image: {
        src: img('/new-online-services/Search Engine Optimization.jpeg'),
        alt: 'Magnifying glass over printed code on a cream page',
      },
      steps: [
        { title: 'Define buyer personas', text: 'Who your customers are, what they need and where they spend time online.' },
        { title: 'Identify goals', text: 'Clear targets for traffic, leads and sales that the whole campaign works toward.' },
        { title: 'Choose marketing channels', text: 'The right mix of search, social, display, video and email for your audience.' },
        { title: 'Set timelines', text: 'A realistic plan with milestones, so progress is easy to track and review.' },
      ],
    },
    why: {
      eyebrow: 'Why us',
      heading: { text: 'Driven by one motto:', accent: 'digital excellence.' },
      text: 'With clients across India and years of advertising experience, we protect and grow your brand online. We find the source of a problem, monitor reviews, analyse feedback and then build your reputation with solutions shaped around your business.',
      image: {
        src: img('/new-online-services/Online Reputation Management.png'),
        alt: 'Golden shield with five stars and customer review cards',
      },
      points: [
        'Proactive online reputation management',
        'In-house expert team, no outsourcing',
        'Trusted alerts, notifications and reports',
        'Customisable, scalable solutions',
        'Strengthening and building your reputation',
      ],
      facts: [
        { value: 'Since 2013', label: 'Advertising experience' },
        { value: 'Pan-India', label: 'Clients across the country' },
        { value: 'In-house', label: 'Experts on every account' },
        { value: 'Real-time', label: 'Brand alerts & reports' },
      ],
      cta: 'Talk to our team',
    },
    measure: {
      eyebrow: 'Measuring success',
      heading: { text: 'We judge every campaign by', accent: 'ROI.' },
      lead: 'Return on investment comes down to two things: how many people convert, and how they behave on your website. We track both and report on them every week.',
      image: {
        src: img('/new-online-services/Search Engine Marketing.png'),
        alt: 'Magnifying glass over a rising golden bar chart',
      },
      columns: [
        { icon: FiTarget, title: 'Conversions', items: ['Online sales', 'In-store sales', 'Website leads', 'Phone & chat leads'] },
        { icon: FiBarChart2, title: 'Website behaviour', items: ['Visits', 'Page views', 'Time on site', 'Bounce rate'] },
      ],
    },
    choose: {
      eyebrow: 'Choosing an agency',
      heading: { text: 'Four things to check', accent: 'before you sign.' },
      checklist: [
        { title: 'Budget vs quality', text: 'Compare what you pay with the quality of work and people you get.' },
        { title: 'Promised results', text: 'Ask what they promise, how it is measured and what happens if targets are missed.' },
        { title: 'Relevant portfolio', text: 'Look for work with businesses similar to yours.' },
        { title: 'A dedicated manager', text: 'Make sure one campaign manager owns your account and is easy to reach.' },
      ],
      aside: {
        tag: 'For start-ups',
        title: 'Big ambitions, limited budget?',
        text: 'We offer customised digital marketing packages for start-ups. There is no fixed package to force on you: pricing depends on your business and your target market.',
        cta: 'Get a free quote',
        image: img('/online services/Ecommerce Solutions.png'),
      },
    },
  },

  seo: {
    intro: {
      eyebrow: 'SEO company in Bangalore',
      heading: { text: 'Be found first when your customers', accent: 'search.' },
      image: {
        src: img('/popular services/Search Engine Optimization.png'),
        alt: 'Magnifying glass over the word SEO beside a rising bar chart',
      },
      paragraphs: [
        'Search engines shape how people discover businesses. If your brand isn’t visible on Google, potential customers land on a competitor instead. IM Solutions offers practical, transparent SEO strategies built around your market and the way your customers search.',
        'For more than 10 years we have worked with brands across industries. We study your ideal customers, how they search and what influences their decisions, then build a clear plan that puts your business in front of them at the right moment. We pair SEO with search engine marketing where it helps, to improve conversions and lead quality.',
      ],
      tagsLabel: 'Types of SEO we deliver',
      tags: ['Technical SEO', 'On-page SEO', 'Local SEO', 'Content strategy', 'Link building', 'Programmatic SEO'],
      highlights: [
        { title: 'Audit before action', text: 'Every project starts with a full review of keywords, content, metadata, speed and schema.' },
        { title: 'Rankings that last', text: 'Safe, ethical techniques that protect your brand and keep working long after launch.' },
        { title: 'Progress you can see', text: 'Daily rank tracking and monthly reports on work done, gains made and next steps.' },
      ],
      cta: { label: 'Get a free SEO audit', note: 'Tailored proposal with keyword timelines' },
    },
    stats: [
      { value: '10+ years', label: 'Of SEO expertise across industries' },
      { value: 'Month 1', label: 'When most clients see early visibility gains' },
      { value: 'Monthly', label: 'Reports with clear next steps' },
      { value: 'Flexible', label: 'Contracts that fit your business' },
    ],
    services: {
      eyebrow: 'Our core SEO services',
      heading: { text: 'Everything it takes to', accent: 'rank higher.' },
      items: [
        {
          icon: FiSearch,
          title: 'Keyword research',
          image: img('/online services/Search Engine Optimization.png'),
          text: 'Starting from your business, products and competitors, we find the high-value keywords that reach a wider market and bring buyers, not just visitors.',
        },
        {
          icon: FiUsers,
          title: 'Competitive analysis',
          image: img('/online services/Search Engine Marketing.png'),
          text: 'We study your competitors’ keywords, backlinks and strategy, and compare their rankings with yours to find the gaps you can win.',
        },
        {
          icon: FiLayers,
          title: 'Detailed site analysis',
          image: img('/online services/Web Designing And Development.png'),
          text: 'A page-by-page review of your website and backlinks to find everything that isn’t search-friendly, from content structure to URL flows.',
        },
        {
          icon: FiSettings,
          title: 'Onsite optimisation',
          image: img('/online services/Creative Designing.png'),
          text: 'Meta tags, headings, image alt text, schema, internal links and page speed: the on-site details Google uses to understand and rank your pages.',
        },
        {
          icon: FiTrendingUp,
          title: 'Rank tracking',
          image: img('/online services/Display Advertisement.png'),
          text: 'We track where your target keywords rank every day and compare them with earlier positions, so progress is always visible.',
        },
        {
          icon: FiBarChart2,
          title: 'Traffic reporting',
          image: img('/online services/Social Media Optimization.png'),
          text: 'Organic traffic monitored in Google Analytics and reported weekly, monthly or quarterly, depending on what your business needs.',
        },
      ],
    },
    process: {
      eyebrow: 'Our approach',
      heading: { text: 'Four steps from audit to', accent: 'top rankings.' },
      image: {
        src: img('/new-online-services/Search Engine Marketing.png'),
        alt: 'Magnifying glass over a rising golden bar chart',
      },
      steps: [
        { title: 'Comprehensive audit', text: 'Keywords, content, headings, URL structure, schema and page speed, reviewed in full.' },
        { title: 'Quick wins first', text: 'We fix the issues that will make the biggest difference soonest.' },
        { title: 'Long-term roadmap', text: 'Content, technical work and authority building planned month by month.' },
        { title: 'Report & refine', text: 'Monthly reports on work done, ranking gains and the plan for next month.' },
      ],
    },
    why: {
      eyebrow: 'Why IM Solutions',
      heading: { text: 'Ethical SEO that', accent: 'actually works.' },
      text: 'We use only safe, ethical SEO practices that protect your brand and support long-term results. Search behaviour and Google’s systems change often, so we keep adapting your plan to what Google expects today, not last year.',
      image: {
        src: img('/new-online-services/Blog Articles.png'),
        alt: 'An open notebook and pens under a warm desk lamp',
      },
      points: [
        'Flexible engagement models',
        'A dedicated in-house team on your account',
        'Clear updates on tasks, timelines and progress',
        'Safe, white-hat techniques only',
        'Plans updated as Google changes',
      ],
      facts: [
        { value: '10+ years', label: 'Of SEO experience' },
        { value: 'White-hat', label: 'Techniques only' },
        { value: 'Monthly', label: 'Progress reports' },
        { value: 'In-house', label: 'Dedicated SEO team' },
      ],
      cta: 'Talk to an SEO expert',
    },
    measure: {
      eyebrow: 'What we cover',
      heading: { text: 'Technical and content SEO,', accent: 'together.' },
      lead: 'Rankings depend on a website search engines can read easily and content people want to read. We work on both at the same time, and back every decision with data.',
      image: {
        src: img('/new-online-services/Website Designing and Development.png'),
        alt: 'A website shown on a desktop monitor and a phone',
      },
      columns: [
        {
          icon: FiCode,
          title: 'Technical & local',
          items: ['Site structure & crawlability', 'Schema & site speed', 'Mobile performance', 'Google Business Profile', 'Local citations & reviews'],
        },
        {
          icon: FiFileText,
          title: 'Content & authority',
          items: ['Titles, headings & internal links', 'Keyword mapping', 'Conversion-focused copy', 'Link building & outreach', 'Scalable landing pages'],
        },
      ],
    },
    choose: {
      eyebrow: 'Who it’s for',
      heading: { text: 'SEO packages that', accent: 'scale with you.' },
      checklist: [
        { title: 'Local shops', text: 'Show up in Google Maps and “near me” searches in your area.' },
        { title: 'Growing SMEs', text: 'Build steady organic leads so you rely less on paid ads.' },
        { title: 'Larger brands', text: 'Scale content and landing pages across many products and cities.' },
        { title: 'E-commerce', text: 'Rank product and category pages for the searches that lead to sales.' },
      ],
      aside: {
        tag: 'Free site analysis',
        title: 'See where your website stands.',
        text: 'Get a free analysis of your website and a tailored SEO proposal with timelines for each set of keywords.',
        cta: 'Get my free analysis',
        image: img('/online services/Blog Articles.png'),
      },
    },
  },

  sem: {
    intro: {
      eyebrow: 'SEM agency in Bangalore',
      heading: { text: 'Be seen at the moment customers are', accent: 'ready to buy.' },
      image: {
        src: img('/popular services/Search Engine Marketing.png'),
        alt: 'Magnifying glass over a rising golden bar chart',
      },
      paragraphs: [
        'A marketing strategy loses its effect without focus. Search engine marketing brings targeted traffic, cuts irrelevant clicks and lifts conversion rates. Most buyers start their journey on a search engine, and if your brand isn’t visible there, you miss them.',
        'SEO alone can be slow to bring traffic, so our SEM services pair search optimisation with paid campaigns on Google Ads, display and remarketing, for fast, measurable results. Instead of a one-size-fits-all package, we build a custom SEM roadmap around your goals, budget and audience.',
      ],
      tagsLabel: 'What our SEM covers',
      tags: ['Google Search Ads', 'Pay Per Click', 'Display Network', 'Remarketing', 'Video Ads', 'Landing pages'],
      highlights: [
        { title: 'Results from day one', text: 'Paid search puts you at the top of Google as soon as campaigns go live.' },
        { title: 'Full control of spend', text: 'You decide the keywords, budget, locations and hours your ads run.' },
        { title: 'Every click accounted for', text: 'Calls, enquiries and sales tracked back to the ad and keyword that drove them.' },
      ],
      cta: { label: 'Plan my campaign', note: 'Free account and keyword review' },
    },
    stats: [
      { value: 'Since 2013', label: 'Running search campaigns' },
      { value: 'Day 1', label: 'Ads live at the top of Google' },
      { value: 'Daily', label: 'Bid and budget monitoring' },
      { value: '100%', label: 'Control over keywords and spend' },
    ],
    services: {
      eyebrow: 'Our core SEM services',
      heading: { text: 'Every lever that turns searches into', accent: 'sales.' },
      items: [
        {
          icon: FiMousePointer,
          title: 'Pay per click advertising',
          image: img('/online services/Search Engine Marketing.png'),
          text: 'Hyper-targeted Google Ads campaigns that bring the right visitors, with smart bidding and ad copy written to convert.',
        },
        {
          icon: FiSearch,
          title: 'Search engine optimisation',
          image: img('/online services/Search Engine Optimization.png'),
          text: 'Organic rankings built alongside your paid campaigns, so you depend less on ads as your visibility grows.',
        },
        {
          icon: FiFileText,
          title: 'Content marketing',
          image: img('/online services/Blog Articles.png'),
          text: 'Blog posts, articles and social content that reach an engaged audience and keep bringing visitors back.',
        },
        {
          icon: FiTarget,
          title: 'Conversion rate optimisation',
          image: img('/online services/Web Designing And Development.png'),
          text: 'Clear calls-to-action, simpler navigation and better landing pages that turn more of your traffic into revenue.',
        },
        {
          icon: FiPieChart,
          title: 'Google Analytics consulting',
          image: img('/online services/Digital Marketing Service.png'),
          text: 'Analytics set up around your business goals, so performance data is easy to read and decisions are easy to make.',
        },
        {
          icon: FiMapPin,
          title: 'Geo-targeted campaigns',
          image: img('/online services/Geolocation Analytical SMS.png'),
          text: 'Reach customers near your store or service area and turn local searches into visits, calls and sales.',
        },
      ],
    },
    process: {
      eyebrow: 'How we run campaigns',
      heading: { text: 'Four steps from keyword to', accent: 'conversion.' },
      image: {
        src: img('/new-online-services/Display Advertisement.png'),
        alt: 'An outdoor billboard advertisement',
      },
      steps: [
        { title: 'Research & plan', text: 'Keywords, competitors, audience and budget mapped into a clear media plan.' },
        { title: 'Build & launch', text: 'Ad copy, creatives, landing pages and conversion tracking set up before launch.' },
        { title: 'Manage bids', text: 'Bids, budgets and negative keywords adjusted daily to lower your cost per lead.' },
        { title: 'Report & scale', text: 'Daily, weekly and monthly reports, then more budget for what performs best.' },
      ],
    },
    why: {
      eyebrow: 'Why IM Solutions',
      heading: { text: 'Creatively led,', accent: 'strategically driven.' },
      text: 'We are a full-service digital agency that knows both organic ranking and ethical PPC. We build campaigns that add traffic today while strengthening your organic rankings for tomorrow, and keep ROI high through constant monitoring, testing and keyword targeting.',
      image: {
        src: img('/new-online-services/Creative Designing.png'),
        alt: 'Gold geometric shape and colour swatches on a design board',
      },
      points: [
        'Keyword research, analysis and bid management',
        'Ad creation, testing and management',
        'Landing page consultation and optimisation',
        'Conversion path analysis and ROI tracking',
        'Advanced Google Ads support',
      ],
      facts: [
        { value: 'Since 2013', label: 'Digital advertising experience' },
        { value: 'Ethical', label: 'PPC and SEO practices' },
        { value: 'Full-funnel', label: 'From click to conversion' },
        { value: 'In-house', label: 'Certified campaign team' },
      ],
      cta: 'Talk to an SEM expert',
    },
    measure: {
      eyebrow: 'Targeting & tracking',
      heading: { text: 'Reach the right people,', accent: 'measure every result.' },
      lead: 'Google shows your ads in search results, on search partner sites and across millions of websites in its display network. We decide exactly who sees them, and track exactly what they do next.',
      image: {
        src: img('/new-online-services/Search Engine Optimization.jpeg'),
        alt: 'Magnifying glass over printed code on a cream page',
      },
      columns: [
        {
          icon: FiUsers,
          title: 'Who sees your ads',
          items: ['Age & gender', 'Location & radius', 'Interests & intent', 'Device type', 'Days & hours'],
        },
        {
          icon: FiBarChart2,
          title: 'What we report',
          items: ['Spend & cost per lead', 'Calls from ads', 'Enquiries & form leads', 'Sales & revenue', 'Return on ad spend'],
        },
      ],
    },
    choose: {
      eyebrow: 'More leads, more calls',
      heading: { text: 'How we turn clicks into', accent: 'enquiries.' },
      checklist: [
        { title: 'Ads that stand out', text: 'Eye-catching, informative copy that earns the click over competitors.' },
        { title: 'Landing pages that answer', text: 'The right information and pricing, so visitors don’t need to look elsewhere.' },
        { title: 'Clear next steps', text: 'Call buttons, forms and offers that make it easy to send an enquiry.' },
        { title: 'Constant testing', text: 'New ads, keywords and pages tested every month to raise conversion rates.' },
      ],
      aside: {
        tag: 'Free campaign audit',
        title: 'Already running Google Ads?',
        text: 'We’ll review your account, find wasted spend and show where better targeting can bring more leads for the same budget.',
        cta: 'Audit my account',
        image: img('/online services/Advertising Agency In Banglore.png'),
      },
    },
  },
};
