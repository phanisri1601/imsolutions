export type ServiceRecord = {
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  benefits: string[];
  category: 'online' | 'offline';
  heroImage?: string;
  heroDecor?: string;
  collageMain?: string;
  collageTop?: string;
  collageBottom?: string;
  faqs?: { q: string; a: string }[];
};

export const serviceData: Record<string, ServiceRecord> = {



  'advertising-agency-bangalore': {
    title: 'Advertising Agency In Bangalore',
    description: 'Premier advertising solutions for businesses in Bangalore.',
    longDescription: `
      <h2>Advertising Agency in Bangalore</h2>
      <p>As a leading advertising agency in Bangalore, we specialize in creating comprehensive marketing strategies tailored to your business needs. We combine creative excellence with data-driven insights to deliver measurable results that exceed expectations.</p>

      <h3>Who are we?</h3>
      <p>We are a full-service advertising and digital marketing agency based in Bangalore, delivering end-to-end solutions across online and offline channels. Our team comprises experienced strategists, creative designers, media planners and performance marketers committed to building brands and driving growth.</p>

      <h3>Our Strengths</h3>
      <ul>
        <li>In-house creative and campaign execution</li>
        <li>Data-driven planning and measurable reporting</li>
        <li>Experienced media buying across digital and traditional channels</li>
        <li>Transparent pricing and timely project delivery</li>
        <li>Solutions tailored to startups, SMEs and enterprises</li>
      </ul>

      <h3>360&deg; Digital Marketing Solution</h3>
      <p>We provide a comprehensive digital marketing suite covering SEO, SEM, social media marketing, content strategy, email marketing and performance advertising. Our campaigns are designed to increase visibility, generate qualified leads and improve conversions.</p>

      <h3>Creative Design & Branding</h3>
      <p>Our creative team delivers compelling design across branding, print, digital creatives and product launches. We build strong visual identities that resonate with your target audience and support brand recall.</p>

      <h3>Maximise Your Lead Generation</h3>
      <p>We combine targeted digital campaigns with offline activations to drive high-quality leads for your business. From paid campaigns to experiential marketing, we ensure enquiries convert into customers.</p>

      <h3>Our Advertising Services</h3>
      <p>We offer a wide range of online and offline advertising services to meet diverse marketing objectives:</p>
      <h4>Online Services</h4>
      <ul>
        <li>Search Engine Optimization (SEO)</li>
        <li>Search Engine Marketing (PPC)</li>
        <li>Social Media Marketing & Paid Social</li>
        <li>Display & Programmatic Advertising</li>
        <li>Online Reputation Management (ORM)</li>
        <li>Email Marketing & Automation</li>
      </ul>

      <h4>Offline Services</h4>
      <ul>
        <li>Hoardings & Billboards</li>
        <li>Bus Branding & Transit Ads</li>
        <li>Airport Advertising</li>
        <li>Mall & Multiplex Advertising</li>
        <li>RWA Activations & Ground Events</li>
        <li>Product Sampling & Brand Activations</li>
      </ul>

      <h3>Industry Solutions</h3>
      <p>We specialise in marketing for multiple sectors including real estate, retail, startups and product launches. Our campaigns are customized for sector-specific KPIs and buyer journeys.</p>

      <h3>Why Choose Us</h3>
      <ul>
        <li>Strategic planning with measurable outcomes</li>
        <li>Integrated online + offline campaign capabilities</li>
        <li>Creative excellence that drives attention</li>
        <li>Dedicated account management and transparent reporting</li>
      </ul>

      <h3>Product Launch & Brand Activation</h3>
      <p>We plan and execute product launches and brand activations that create buzz and meaningful consumer engagement  from pre-launch hype to on-ground activations and post-launch analysis.</p>

      <h3>Real Estate & Start-up Marketing</h3>
      <p>For real estate developers, we provide targeted property marketing, virtual tours and lead nurturing. For startups, we offer lean, scalable marketing strategies to accelerate traction and growth.</p>

      <h3>Contact & Next Steps</h3>
      <p>If you want to discuss how our advertising services can help your brand in Bangalore, reach out to us:</p>
      <ul>
        <li><strong>Phone:</strong> +91 888 056 4488</li>
        <li><strong>Email:</strong> info@imsolutions.mobi</li>
        <li><strong>Corporate Office:</strong> #122, 8th Main Road, Bangalore</li>
      </ul>

      <p>We'd love to understand your objectives and propose a campaign that delivers results. Contact us today for a free consultation.</p>
    `,
    features: [
      'Strategic Campaign Planning',
      'Creative Design & Execution',
      'Media Planning & Buying',
      'Digital & Traditional Media',
      'Performance Analytics',
      'Brand Positioning'
    ],
    benefits: [
      'Increased Brand Visibility',
      'Higher Engagement Rates',
      'Better ROI on Marketing Spend',
      'Targeted Audience Reach',
      'Measurable Results',
      'Expert Guidance'
    ],
    category: 'online'
  },
  'digital-marketing-service': {
    title: 'Digital Marketing Service',
    description: 'Comprehensive digital marketing strategies to boost your online presence.',
    longDescription: 'Our digital marketing services encompass all aspects of online promotion, from SEO to social media marketing. We help businesses establish a strong digital footprint and engage with their target audience effectively.',
    features: [
      'SEO Optimization',
      'Social Media Marketing',
      'Email Marketing',
      'Content Marketing',
      'PPC Advertising',
      'Analytics & Reporting'
    ],
    benefits: [
      'Enhanced Online Visibility',
      'Increased Website Traffic',
      'Higher Conversion Rates',
      'Cost-Effective Marketing',
      'Real-Time Performance Tracking',
      'Scalable Solutions'
    ],
    category: 'online',
    faqs: [
      {
        q: 'Why should my business work with a digital marketing agency?',
        a: 'Your customers are online, so your business needs to be too. More than 70 million websites worldwide use digital analytics tools (BuiltWith). An agency helps you reach the right audience precisely and saves the time and resources it would take to build that expertise in-house.',
      },
      {
        q: 'Which companies need digital marketing services?',
        a: 'Every company that wants to grow, from start-ups to large enterprises. Global brands such as Amazon, Google, Tesco and Dell invest heavily in digital marketing, and the same tools help smaller businesses compete.',
      },
      {
        q: 'Who works on my account at a digital marketing company?',
        a: 'A typical team includes a content strategist, a project manager, a graphic designer, an SEO specialist, a marketing specialist and a front-end developer. Each handles one part of the campaign, coordinated by your account manager.',
      },
      {
        q: 'How much should I spend on digital marketing?',
        a: 'There is no fixed rule. The right budget depends on your type of business and your target market. We offer customisable pricing and never force a fixed package, so contact us for a free quote based on your goals.',
      },
      {
        q: 'How do you measure the success of digital marketing?',
        a: 'We measure return on investment through two things. Conversions: online sales, in-store sales, website leads, and phone and chat leads. Website behaviour: visits, page views, time on site and bounce rate. You receive reports on both every week.',
      },
      {
        q: 'What process does a good digital marketing company follow?',
        a: 'Four steps: define your buyer personas, identify your goals, decide on the marketing channels, and set timelines. Following a standard process raises your visibility and builds brand recognition.',
      },
      {
        q: 'Why choose a digital marketing agency in Bangalore?',
        a: 'Bangalore agencies such as IM Solutions bring broad experience, a portfolio across many industries, and trained specialists who keep up with changes in search, social and advertising platforms.',
      },
      {
        q: 'Does IM Solutions help start-ups with digital marketing?',
        a: 'Yes. We offer customised digital marketing packages for start-ups with limited budgets, focused on the channels most likely to bring early customers.',
      },
      {
        q: 'How do I choose the right digital marketing agency?',
        a: 'Check four things: how the budget compares with the quality of work; what results are promised, how they are measured and what happens if targets are missed; whether they have worked with businesses like yours; and whether you get a dedicated campaign manager who is easy to reach.',
      },
    ],
  },
  'seo': {
    title: 'Best SEO Service in Bangalore',
    description: 'IM Solutions is positioned as one of the Leading SEO Company in Bangalore, offering practical and transparent SEO strategies that fit your market and search intent.',
    longDescription: `
      <h2>Best SEO Company in Bangalore  IM Solutions</h2>
      <p>Search engines have changed how people discover businesses. If your brand isn’t visible on Google, potential customers will land on a competitor instead.</p>
      <h3>Why settle for average when you can aim for the top?</h3>
      <p>IM Solutions is positioned as one of the Leading SEO Company in Bangalore, offering practical and transparent SEO strategies that fit your market and search intent. Our team stays aligned with the latest updates, supported by insights like those covered in our guide on modern SEO and AI-powered search.</p>
      <h3>10+ Years of SEO Expertise Backed by Real Growth</h3>
      <p>For more than 10 years, IM Solutions has worked with brands across different industries as a trusted SEO agency in Bangalore. We study your ideal customers, how they search, and what influences their decisions. From there, we build a clear plan that positions your business at the right moment in their search path.</p>
      <p>Search visibility only works when users enjoy the experience on your site. That’s why we combine SEO with smart Search Engine Marketing to improve conversions and lead quality. Every project begins with a detailed auditcovering keywords, content structure, metadata, page performance, URL flows, schema setup, and other key on-site elements.</p>
      <h3>Staying Ahead in a Constantly Changing Search Landscape</h3>
      <p>Search behaviour changes often, and Google adjusts its systems just as quickly. IM Solutions keeps your SEO campaign ahead by adapting your plan to match current patterns. Our Digital Marketing Services evolve continuously, keeping your website aligned with what Google expects todaynot last year.</p>
      <h3>Ethical SEO That Actually Works</h3>
      <p>Some agencies cut corners. We don’t. IM Solutions relies only on safe, ethical SEO practices that protect your brand and support long-term results. Most businesses notice early improvements in search visibility within the first month.</p>
    `,
    features: [
      'Keywords Research',
      'Competitive Analysis',
      'Rank Tracking',
      'Traffic Reporting',
      'Detailed Analysis',
      'Onsite Optimisation'
    ],
    benefits: [
      'Better Rankings',
      'Consistent Organic Traffic',
      'Higher Conversions',
      'Long-Term Results',
      'Cost-Effective Marketing',
      'Competitive Advantage'
    ],
    category: 'online',
    faqs: [
      {
        q: 'How can SEO benefit my business?',
        a: 'SEO works for businesses of every size. It costs far less over time than paying for every click with search ads, and good rankings come from useful, high-quality content that keeps bringing in visitors long after it is published.',
      },
      {
        q: 'Which industries need SEO the most?',
        a: 'Every industry with a website. Whether you sell products, services or property, ranking for the searches your customers make brings steady enquiries and builds brand recognition.',
      },
      {
        q: 'Why is search engine optimisation important?',
        a: 'Top rankings drive sales and enquiries. SEO also improves the experience on your website, and following Google’s guidelines, such as responsive design and a secure (SSL) site, supports your rankings.',
      },
      {
        q: 'What is the role of SEO in digital marketing?',
        a: 'Most buying decisions start with a search, so most digital marketing plans are built around SEO. It supports your paid ads, social media and content by making your brand easy to find.',
      },
      {
        q: 'Do you offer SEO services for small businesses?',
        a: 'Yes. The core SEO work is the same for every business; the scale changes with the size of your website. We offer packages for local shops, growing SMEs and larger brands.',
      },
      {
        q: 'Will I get SEO reports?',
        a: 'Yes. Every month you receive a report covering the work done, ranking improvements and the plan for the next month.',
      },
      {
        q: 'When can I expect SEO results?',
        a: 'It depends on your website, industry and how competitive your keywords are. Most businesses see early visibility gains within the first month. Before we start, we analyse your site and give you a plan with timelines for each set of keywords.',
      },
      {
        q: 'Can I stop SEO once I reach the top rankings?',
        a: 'We don’t recommend it. Competitors keep optimising and Google’s guidelines keep changing, so rankings slip without ongoing work.',
      },
    ],
  },
  'sem': {
    title: 'Search Engine Marketing (SEM) Agency',
    description: 'Your marketing strategy can lose its effectiveness without the right focus and direction. This is where Search Engine Marketing (SEM) becomes essential.',
    longDescription: `
      <h2>Search Engine Marketing (SEM) Agency Company In Bangalore</h2>
      <p>Your marketing strategy can lose its effectiveness without the right focus and direction. This is where Search Engine Marketing (SEM) becomes essential. It helps businesses generate targeted traffic, eliminating irrelevant clicks and improving conversion rates. As the number of online shoppers continues to grow, most users begin their journey with a search engine. If your brand isn’t visible there, you're missing out on a powerful opportunity to scale your reach and growth.</p>
      <h3>Don’t miss out anymore!</h3>
      <p>With IM Solutions, a professional and result-driven SEM Company in Bangalore, your business can gain unmatched online visibility and remain relevant in today’s competitive market. As a trusted Search Engine Marketing Company in Bangalore, IM Solutions offers comprehensive SEM services that give your business the advantage it needs. Our tailor-made SEM strategies are designed to maximize business leverage at minimal cost and risk.</p>
      <p>Our Search Engine Marketing Agency in Bangalore understands that SEO alone might not be enough to drive traffic quickly. That’s why our SEM services combine strategic SEO techniques with effective paid advertising campaigns to ensure fast and measurable results. Whether it’s Google Ads, display marketing, or remarketing strategies, we deliver consistent traffic and lead generation for your business.</p>
      <p>At IM Solutions, our goal is to drive meaningful traffic to your website using precise SEM techniques that increase your sales and elevate your brand presence. Unlike a one-size-fits-all approach, we develop a custom SEM roadmap based on your unique business goals, constraints, and target audience.</p>
    `,
    features: [
      'Search Engine Optimisation (SEO)',
      'Pay Per Click (PPC) Advertising',
      'Content Marketing',
      'CRO Services',
      'Google Analytics Consulting',
      'Geographical SEO Target'
    ],
    benefits: [
      'Immediate Results',
      'Highly Targeted Reach',
      'Measurable ROI',
      'Quick Market Testing',
      'Complete Control',
      'Scalable Campaigns'
    ],
    category: 'online',
    faqs: [
      {
        q: 'What results can I expect from SEM?',
        a: 'SEM has a direct effect on leads. Most businesses see a clear rise in website traffic, enquiries and calls to the phone number shown in their ads, often within days of launch.',
      },
      {
        q: 'Which platform do you use for SEM?',
        a: 'Mainly Google. Your ads can appear in Google search results, on Google search partner sites and across the Google Display Network of millions of websites.',
      },
      {
        q: 'Can I choose who sees my ads?',
        a: 'Yes. We can target by age, gender, location, interests and device, and schedule ads to run only on the days and hours that suit your business.',
      },
      {
        q: 'How do you make sure SEM brings more leads and calls?',
        a: 'We write eye-catching, informative ads, send visitors to landing pages with the right information and pricing, and add clear prompts to call or send an enquiry.',
      },
      {
        q: 'How can I measure SEM performance?',
        a: 'You get daily, weekly and monthly reports showing what you spent and the sales, leads, enquiries and calls it generated.',
      },
      {
        q: 'How much budget do I need for Google Ads?',
        a: 'There is no fixed minimum. We recommend a budget based on your industry, keyword costs and goals, start with what gives reliable data, then scale what performs.',
      },
      {
        q: 'What is the difference between SEO and SEM?',
        a: 'SEO earns free organic rankings over time; SEM uses paid ads to appear at the top straight away. We often run both, so paid ads bring leads now while organic visibility grows.',
      },
      {
        q: 'Do I keep control of my Google Ads account?',
        a: 'Yes. The account is set up in your business’s name and you have full access to it, along with all the data and reports.',
      },
    ],
  },
  'online-reputation-management': {
    title: 'Online Reputation Management (ORM) Services',
    description: 'Build your brand image and proactively create a connection with your customers with our ORM services.',
    longDescription: `
      <h2>Online Reputation Management Company Bangalore</h2>
      <p>Are you looking ORM Agency in Bangalore to build your brand image and proactively create a connection with your customers? Whether you are a business house, individual, or any professional looking to expand your new popularity or counter negativity online, you have landed at the right place. Put your faith in IM Solutions ORM company Bangalore to create an impactful online reputation for you.</p>
      <p>IM Solutions is a leading Online Reputation Management Company Bangalore serving businesses of all sizesbig, midsize, small, and start-ups with a complete range of online public relations, brand management, and digital marketing solutions. We offer the best reputation repair solution and brand management services available in the market. Our goal is to showcase all the good things your brand has to offer, adding value to the lives of people.</p>
      <p>The Internet can be misused to trash your brand image and create a negative thread, like a garbage bin where anybody can post negative comments about you. Such negative comments are not only a nuisance but also can act like a garbage bin where anybody can post negative comments about you. In a crisis like this, IM Solutions comes to the rescue of your brand, business, and ultimately, fights back against all the false rumours on the web about your brand.</p>
      <p>IM Solutions, a leading Online Reputation Management Services Bangalore, specializes in Online Reputation Management (ORM) by effectively combating negativity such as bad reviews, hate blogs, unpleasant testimonials, and scam allegations that could harm your brand’s credibility.</p>
    `,
    features: [
      'Review Management',
      'Monitor Online Criticism',
      'Personal Reputation',
      'Brand Protection',
      'Push Down Negativity',
      'Repair Reputation'
    ],
    benefits: [
      'Enhanced Brand Trust',
      'Positive Online Presence',
      'Crisis Prevention',
      'Customer Confidence',
      'Competitive Edge',
      'Business Growth'
    ],
    category: 'online'
  },
  'website-design-development': {
    title: 'Website Design and Development Company',
    description: 'We design the right & interactive website for you that meets your requirements as well as your target audience.',
    longDescription: `
      <h2>Best Website Design Company in Bangalore</h2>
      <p>How many Customers do you have on your website? The first impression of your website can make a huge difference on your potential customers! A website is not just a digital presence. It is a channel that ‘talks’ to your visitors. That is why it takes just a second for visitors to judge if a website is professional and trustworthy. Don’t gamble on your brand’s website. It can cost you your customers! It can impact the conversion rate and prevent bouncing off from your website.</p>
      <p>As a leading web designing service Company, IM Solutions specialises in developing a website that is intuitive and functional to your visitors need. IM Solutions is no. 1 website located in Bangalore which not only builds unique marketable designs but also provides ultimate website development services and support. We design responsive websites for our clients that not only look aesthetically pleasant but also help you with better conversion rates and ultimately giving you a much higher return on your investment in getting a web presence for your business.</p>
      <p>Our websites are designed to enable surpassing the geographical limitations and attract customers from around the world. Thus, setting you site apart from the digital crowd for years to come. We have worked with hundreds of clients. Be it starting a new site, redesigning an existing site, adding new features to your present site, or improving the ranking of your site in search results, we are the first preference for most businesses.</p>
    `,
    features: [
      'Creative Graphics',
      'Mobile Ready Web Design',
      'Hosting And Support',
      'Conversion Focus Design',
      'Multi-Sector Websites',
      'Solid Content'
    ],
    benefits: [
      'Professional Online Presence',
      'Improved User Engagement',
      'Higher Conversion Rates',
      'Mobile-Friendly Experience',
      'SEO-Optimized',
      'Scalable Architecture'
    ],
    category: 'online'
  },
  'social-media-optimization': {
    title: 'Social Media Optimization Agency',
    description: 'Social media optimization is Search engine optimization (SEO) combined with Social Media. Walla! You get a Marketing Ginny.',
    longDescription: `
      <h2>Social Media Optimization Company</h2>
      <p>Social media optimization is Search engine optimization (SEO) combined with Social Media. Walla! You get a Marketing Ginny. Seeing is believing. Social media optimization makes people see your brand. As a Social Media Optimization Agency, we have the experience, insight, and knowledge to make your next social media campaign a winner. IM Solutions has orchestrated a few of the most viral marketing campaigns on the Internet. Data is the new oil, and we have the data.</p>
      <p>Specialising in Social Media Optimization Services, IM Solutions attempts to build your business’s stature and increase your branding. Presenting your business’s best brand value, we help design it in such a way that it becomes a buzzfeed on the social media platforms. Our social media optimization tools let you know when people start including your brand in the chatter. We provide an affordable Social Media Optimization Company in Bangalore for business enhancement that further enhances your visibility on the internet.</p>
      <p>Our Social Media Optimization Services in Bangalore include reports of the progress on social media monitoring from time to time to track the progress of your social media performance. The only thing that you have to do is to tell us about your requirements, and then it is our task to spread your platform widely on these social media sites.</p>
    `,
    features: [
      'Offsite SMO',
      'Onsite SMO',
      'Content And Profile',
      'Brand Awareness',
      'Communication',
      'Authentic And Publicized'
    ],
    benefits: [
      'Increased Followers',
      'Higher Engagement Rates',
      'Brand Awareness',
      'Community Building',
      'Social Proof',
      'Customer Insights'
    ],
    category: 'online'
  },
  'social-media-marketing': {
    title: 'Social Media Marketing Agency',
    description: 'Social media marketing is about connecting, interacting, and growing alongside your customers.',
    longDescription: `
      <h2>Social Media Marketing Agency in Bangalore</h2>
      <p>Over 90% of brands today market themselves on Facebook, and more than 6 million business-related images are uploaded online daily. Gone are the days when social media was purely for entertainment. It has evolved into a powerful business tool to showcase products, engage meaningfully with clients, increase sales, and establish a brand’s authority in its niche.</p>
      <p>In today’s digital age, platforms like Facebook, YouTube, Instagram, and others have transformed how people think, shop, and make decisions. Social media has completely reshaped the marketing landscape. If you're a business owner, investing in a Social Media Marketing Company in Bangalore can be the game-changer for your brand. Social media marketing is about connecting, interacting, and growing alongside your customers. If your business isn’t active and engaging on these platforms, you're missing out on a major opportunity for brand awareness and customer retention.</p>
      <p>At IM Solutions, a leading Social Media Management Company in Bangalore, we offer services that help brands understand what people are saying about their products and services online. We help you determine how and when to engage with your audience, manage conversations, and design strategies tailored to each social platform. As a full-service Social Media Agency in Bangalore, we understand that social media is at the heart of your online presence.</p>
    `,
    features: [
      'Market Targeting',
      'Content Creation',
      'Social Media Profile',
      'Analytic Monitoring',
      'Popular Social Media',
      'Graphics Creation'
    ],
    benefits: [
      'Brand Visibility',
      'Customer Engagement',
      'Lead Generation',
      'Sales Growth',
      'Brand Loyalty',
      'Cost-Effective Marketing'
    ],
    category: 'online'
  },
  'software-design-development': {
    title: 'Software Development Company',
    description: 'IM Solutions is the best software development company providing premier custom software development services to clients from different sectors.',
    longDescription: `
      <h2>Software Development Company Bangalore</h2>
      <p>We live in an era of fast phase technology and technology has a lot of influence on the businesses and how they operate. For a successful business, online platforms and mobile apps have become a necessity since they provide a pathway for your clients to contact you and shop for your items and administrations. To create a flawless-running software product is an essential element of every business operations and the software transforms it into an organized development structure. But the foundation of the journey will depend on whether you’ll find the right team to do it.</p>
      <p>IM Solutions is the best software development company providing premier custom software development services to clients from different sectors. Software design and development is paramount to a successful business. We understand how important this process is. IM Solutions always remain frontier in catering to different types of software development to address the intricate needs of the high-tech era.</p>
      <p>As every business is different, so are its software requirements. IM Solution’s Software Development permits the businesses to create customized solutions to meet the specific needs of their organization. Although, Software development involves several tasks and includes some upfront costs, a standout amongst the most widely recognized purpose behind developing software is to meet the specific needs or demands of the client.</p>
    `,
    features: [
      'Software Solution',
      'Custom Software',
      'Maintenance And Support',
      'Software Development',
      'Software Consulting',
      'Software Integration'
    ],
    benefits: [
      'Tailored Solutions',
      'Improved Efficiency',
      'Cost Savings',
      'Scalability',
      'Reliable Support',
      'Future-Proof Technology'
    ],
    category: 'online'
  },
  'geolocation-sms': {
    title: 'Geolocation Analytical SMS',
    description: 'Targeted SMS campaigns using geolocation data.',
    longDescription: 'Reach your customers with location-based SMS messages that drive immediate action and engagement. Our geolocation SMS platform provides precise targeting and analytics.',
    features: [
      'Location-Based Targeting',
      'Real-Time Messaging',
      'Analytics Dashboard',
      'Campaign Management',
      'Compliance Tracking',
      'Integration Options'
    ],
    benefits: [
      'Targeted Messaging',
      'High Open Rates',
      'Immediate Response',
      'Cost-Effective',
      'Better Targeting',
      'Measurable Results'
    ],
    category: 'online'
  },
  'ai-advertising-agency': {
    title: 'AI Advertising Agency',
    description: 'IM Solutions is a premier AI advertising agency transforming digital marketing through intelligent automation and data-driven strategies.',
    longDescription: `
      <h2>AI Advertising Agency in Bangalore</h2>
      <p>IM Solutions, based in Bangalore, is a premier AI advertising agency transforming digital marketing through intelligent automation and data-driven strategies. Leveraging artificial intelligence, the agency creates highly targeted, personalized campaigns that maximize engagement and return on investment for clients across industries.</p>
      <p>By harnessing machine learning, predictive analytics, and programmatic advertising, IM Solutions automates media buying, optimizes campaigns in real time, and delivers creative content tailored to audience behavior. This approach not only saves time but also ensures marketing budgets are spent efficiently.</p>
      <p>Serving startups and enterprises alike, IM Solutions combines Bangalore’s tech expertise with local market knowledge to help businesses scale rapidly and stay competitive in today’s dynamic digital landscape. With IM Solutions, brands gain smarter advertising solutions that adapt and evolve with changing consumer trends.</p>
    `,
    features: [
      'AI Campaign Optimization',
      'Predictive Analytics',
      'Automated Bidding',
      'Smart Targeting',
      'Performance Prediction',
      'Continuous Learning'
    ],
    benefits: [
      'Better Campaign Performance',
      'Improved ROI',
      'Faster Optimization',
      'Better Insights',
      'Competitive Advantage',
      'Future-Ready Strategy'
    ],
    category: 'online'
  },
  'creative-designing': {
    title: 'Creative Designing Services',
    description: 'Creativity is an ocean with limitless possibilities. It goes beyond mere artistic paintings. When creativity enters the professional world, it takes the form of graphic art.',
    longDescription: `
      <h2>Creative Ad Design Agencies In Bangalore</h2>
      <p>Creativity is an ocean with limitless possibilities. It goes beyond mere artistic paintings. When creativity enters the professional world, it takes the form of graphic art. Creative arts and design enhance businesses widely by giving a more aesthetically pleasant presentation and better brand value.</p>
      <p>At IM Solutions, we believe that Art is one of the aspects that add limitless imagination! We use the powerful tool of art to enhance the performance of your business. With the touch of creativity, we use it to grab the attention of the customers and even passive users that enhance the image of our brand which will result in better revenues and better business! IM Solutions encourages businesses to go beyond free online designs or templates. We want businesses irrespective of their size an industry to stay unique and stay beautiful. With IM Solutions professional creative design, we refuel your creative design needs and take it to the next level.</p>
      <p>Being in the advertising industry for long, IM Solutions has mastered the balance of art and science needed to offer exceptional artwork services to clients from different industries. Our creative design services include multiple sub-services such as Illustration, UI/UX Design and Image editing and much more. Every creative design we make are made to lure the audience’s attention and drawing in potential customers through visual communication.</p>
    `,
    features: [
      'Brochure Design',
      'Branding Identity',
      'Business Card Design',
      'App Design',
      'Print Design',
      'Banner Design'
    ],
    benefits: [
      'Strong Brand Identity',
      'Professional Image',
      'Increased Engagement',
      'Memorable Designs',
      'Consistent Branding',
      'Creative Excellence'
    ],
    category: 'online'
  },
  'api-integration': {
    title: 'API Integration Services',
    description: 'IM Solutions specializes in integrating custom API applications for your business websites or web applications for enhanced performance.',
    longDescription: `
      <h2>API Integration Service in Bangalore</h2>
      <p>By 2020, there will be more than 85 billion devices connected to the Internet of Things. In the evolving business scenario, cloud services, mobile apps, analytical tools and other embedded devices including wearables have become imperative. However, if these systems work disparately, it is only going to be futile and complex exercise. For them to interact with each other coherently there has to be a communication gateway. As a leading API integration company, IM Solutions build such communication gateways through Application Programming Interfaces (APIs) and manage them across their lifecycle.</p>
      <p>All kinds of enterprises has to link disparate applications and databases to optimize the value of existing system. Any kind of enterprise applications that amalgamate useful APIs provides enhanced functionality than those that work in isolation. IM Solutions leverage the rich API economy for integrations and also secures communication and accelerates outreach across digital channels. We specialise in building custom API integration that perfectly matches your enterprise system requirements. We enable clients in aligning business processes and achieve better connectivity through standard and custom APIs linking to third-party applications and websites</p>
    `,
    features: [
      'Accelerating Businesses with API',
      'Connecting Enterprise Applications',
      'Secure Ecosystem',
      'Custom API Integration',
      'API Implementation Services',
      'API Consultancy'
    ],
    benefits: [
      'Enhanced Functionality',
      'Better Integration',
      'Improved Efficiency',
      'Scalability',
      'Cost Reduction',
      'Seamless Operation'
    ],
    category: 'online'
  },
  'ecommerce-solutions': {
    title: 'Ecommerce Solutions',
    description: 'Complete e-commerce solutions to grow your online business.',
    longDescription: 'We provide end-to-end e-commerce solutions including platform setup, payment integration, and optimization for maximum sales.',
    features: [
      'Platform Setup',
      'Payment Gateway Integration',
      'Inventory Management',
      'Order Tracking',
      'Customer Portal',
      'Analytics Dashboard'
    ],
    benefits: [
      'Increased Sales',
      'Better Customer Experience',
      'Reduced Cart Abandonment',
      'Improved Conversion',
      'Easy Management',
      'Scalable Growth'
    ],
    category: 'offline'
  },
  'email-marketing': {
    title: 'Email Marketing',
    description: 'Effective email marketing campaigns to reach your audience.',
    longDescription: 'Our email marketing services help you build relationships with customers through targeted, personalized email campaigns.',
    features: [
      'Email Campaign Design',
      'List Management',
      'Automation',
      'Personalization',
      'A/B Testing',
      'Analytics & Reporting'
    ],
    benefits: [
      'High ROI',
      'Direct Customer Communication',
      'Customer Retention',
      'Lead Nurturing',
      'Cost-Effective',
      'Measurable Results'
    ],
    category: 'offline'
  },
  'mobile-app-development': {
    title: 'Mobile Application Development',
    description: 'Custom mobile app development for iOS and Android.',
    longDescription: 'We develop feature-rich mobile applications that provide excellent user experience and drive business results.',
    features: [
      'iOS Development',
      'Android Development',
      'Cross-Platform Solutions',
      'UI/UX Design',
      'App Store Optimization',
      'Maintenance Support'
    ],
    benefits: [
      'Wider Audience Reach',
      'Better Engagement',
      'Brand Loyalty',
      'Additional Revenue',
      'Competitive Edge',
      'Future Growth'
    ],
    category: 'offline'
  },
  'real-estate-marketing': {
    title: 'Real Estate Online Marketing Service',
    description: 'Specialized marketing solutions for real estate businesses.',
    longDescription: 'Our real estate marketing services help you reach qualified buyers and sellers through targeted online campaigns.',
    features: [
      'Property Listings',
      'Virtual Tours',
      'Lead Generation',
      'Email Campaigns',
      'Social Media Marketing',
      'Analytics'
    ],
    benefits: [
      'More Qualified Leads',
      'Faster Sales',
      'Better Pricing',
      'Wider Exposure',
      'Cost Savings',
      'Market Analysis'
    ],
    category: 'offline'
  },
  'display-advertisement': {
    title: 'Display Advertisement',
    description: 'Strategic display advertising across premium networks.',
    longDescription: 'Reach your target audience through eye-catching display ads on relevant websites and platforms.',
    features: [
      'Banner Design',
      'Network Placement',
      'Audience Targeting',
      'Performance Tracking',
      'Optimization',
      'Campaign Management'
    ],
    benefits: [
      'Brand Awareness',
      'Targeted Reach',
      'Professional Appearance',
      'Flexible Placement',
      'Measurable Results',
      'Cost Control'
    ],
    category: 'offline'
  },
  'blog-articles': {
    title: 'Blog Articles',
    description: 'High-quality blog content that engages and converts.',
    longDescription: 'We create compelling blog articles that attract traffic, establish authority, and convert readers into customers.',
    features: [
      'Content Writing',
      'SEO Optimization',
      'Topic Research',
      'Editorial Calendar',
      'Publishing Support',
      'Performance Analysis'
    ],
    benefits: [
      'Increased Traffic',
      'SEO Benefits',
      'Thought Leadership',
      'Customer Engagement',
      'Lead Generation',
      'Brand Authority'
    ],
    category: 'offline'
  },
  'classified-portal': {
    title: 'Classified Portal Management',
    description: 'Complete classified portal development and management.',
    longDescription: 'We develop and manage classified portals that connect buyers and sellers efficiently.',
    features: [
      'Portal Development',
      'User Management',
      'Listing Management',
      'Payment Integration',
      'Search Functionality',
      'Mobile Responsive'
    ],
    benefits: [
      'Reliable Platform',
      'User-Friendly Interface',
      'Revenue Generation',
      'Scalability',
      'Reduced Support Costs',
      'Growth Potential'
    ],
    category: 'offline'
  },
  'press-releases': {
    title: 'Press Releases Services',
    description: 'Professional press release writing and distribution.',
    longDescription: 'Our press release services help you communicate important news and announcements to media and stakeholders.',
    features: [
      'Press Release Writing',
      'Media Distribution',
      'Press Kit Development',
      'Media Relations',
      'Coverage Tracking',
      'PR Strategy'
    ],
    benefits: [
      'Media Coverage',
      'Brand Visibility',
      'Thought Leadership',
      'Crisis Communication',
      'Stakeholder Trust',
      'Market Awareness'
    ],
    category: 'offline'
  },
  'bus-branding': {
    title: 'Bus Branding',
    description: 'IM Solutions is a reputed Bus Branding Agency offering services in Bangalore, Karnataka. We do interior/exterior branding on BMTC, KSRTC, Volvo buses.',
    longDescription: `
      <h2>Bus Branding</h2>
      <h3>Bus advertisement</h3>
      <p>The good thing about bus advertisement is that it offers various options for you to choose from like Parisaravahini buses that are usually very cost effective option and there are AC buses such as VayuVajra buses, offering premium bus advertisement option. Bus branding in Bangalore is right option for businesses which are focusing on a specific region or location to achieve the right visibility.</p>
      <p>Bus advertisement brings with it innovative, color, and large designs which draw attention of commuters and the best thing is that it is a type of advertisement that no one can switch off. Moreover, it provides brands complete exclusivity in advertising space they are targeting and delivers the right results.</p>
    `,
    features: [
      'Non AC Buses',
      'AC Buses',
      'KSRTC',
      'Full Bus Interior',
      'Full Bus Exterior',
      'Full Bus'
    ],
    benefits: [
      'Target the right commuters across localities',
      'Inform about offers and discounts using large ad space',
      'Deliver your branding message to the masses at low cost',
      'High exposure (people cannot switch it off)',
      'Round-the-clock visibility as buses commute daily',
      'Reach a large audience base across the city'
    ],
    faqs: [
      {
        q: 'Why bus branding is so popular?',
        a: 'There are various reasons behind popularity of bus branding. First of all, people cannot turn it off, as happens with TV or radio ads, giving your ads greater exposure. Secondly, buses commute on daily basis, which ensure round-the-clock visibility of your ads. Lastly, buses reach every part of the city, helping you reach a large audience base.'
      },
      {
        q: 'What are the dimension details for interior branding on AC Buses?',
        a: 'The following are the dimension details: Driver Seat Back – 20 W x 30 H Inches; Passenger Seat Back – 11 W x 8 H Inches.'
      },
      {
        q: 'What is the duration for bus advertisement?',
        a: 'Campaign duration can be 1 month/ 2 months/ 3 months, depending upon your requirement and budget.'
      },
      {
        q: 'What are the different media options?',
        a: 'Media options include Full Bus Interior/ Full Bus Exterior/ Full Bus.'
      },
      {
        q: 'How can I know that my bus ad has been executed?',
        a: 'We will be sharing the execution pictures within two working days after the campaign goes live.'
      },
      {
        q: 'What are the marketing goals that bus advertisement can help us achieve?',
        a: 'Bus branding can help you accomplish different marketing goals such as promotion of seasonal specials, announcement of new products, and also for general branding.'
      }
    ],
    category: 'offline'
  },
  'rwa-activation': {
    title: 'RWA Activation',
    description: 'Community-focused RWA activation campaigns.',
    longDescription: 'We design and execute RWA activation campaigns that engage residents and build community relationships.',
    features: [
      'Community Events',
      'Product Sampling',
      'Resident Engagement',
      'Newsletter Distribution',
      'Community Building',
      'Feedback Collection'
    ],
    benefits: [
      'Direct Community Reach',
      'High Engagement',
      'Brand Trust',
      'Local Market Penetration',
      'Word-of-Mouth',
      'Community Loyalty'
    ],
    category: 'offline'
  },
  'btl-advertising': {
    title: 'BTL Advertising',
    description: 'Below-the-line advertising solutions for direct engagement.',
    longDescription: 'Our BTL advertising services create direct engagement opportunities with your target audience.',
    features: [
      'Ground Activations',
      'Sampling Programs',
      'Event Marketing',
      'Guerrilla Marketing',
      'Experiential Marketing',
      'Direct Sales Support'
    ],
    benefits: [
      'Direct Consumer Engagement',
      'High Participation',
      'Immediate Feedback',
      'Sales Boost',
      'Brand Experience',
      'Customer Conversion'
    ],
    category: 'offline'
  },
  'mall-advertising': {
    title: 'Advertising Activities In Malls & Multiplex',
    description: 'Premium advertising at high-traffic mall locations.',
    longDescription: 'Reach affluent consumers with targeted advertising placements in malls and multiplex cinemas.',
    features: [
      'Display Boards',
      'Digital Screens',
      'Kiosk Placement',
      'Sampling Zones',
      'Event Sponsorships',
      'Premium Locations'
    ],
    benefits: [
      'High-Value Audience',
      'Premium Locations',
      'Multiple Touch Points',
      'Brand Prestige',
      'Sales Opportunities',
      'Weekend Traffic'
    ],
    category: 'offline'
  },
  'tech-park-ads': {
    title: 'Advertisements In Tech Parks',
    description: 'Targeted advertising in technology parks and IT hubs.',
    longDescription: 'Reach tech-savvy professionals and IT companies with strategic advertising in technology parks.',
    features: [
      'Office Building Ads',
      'Digital Displays',
      'Cafeteria Advertising',
      'Parking Lot Placement',
      'Professional Targeting',
      'High-Value Audience'
    ],
    benefits: [
      'Tech-Savvy Audience',
      'Professional Demographic',
      'B2B Opportunities',
      'High Purchasing Power',
      'Brand Association',
      'Qualified Leads'
    ],
    category: 'offline'
  },
  'airport-advertising': {
    title: 'Advertising in Airports',
    description: 'Premium airport advertising to reach affluent travelers.',
    longDescription: 'Capture attention of high-value travelers with strategic advertising placements throughout airport facilities.',
    features: [
      'Terminal Advertising',
      'Baggage Claim Display',
      'Gate Advertising',
      'Digital Screens',
      'Premium Locations',
      'High-Value Audience'
    ],
    benefits: [
      'Affluent Audience',
      'Premium Exposure',
      'International Reach',
      'High-Frequency Viewing',
      'Brand Association',
      'Business Travelers'
    ],
    category: 'offline'
  },
  'paper-insertion': {
    title: 'Paper Insertion',
    description: 'Newspaper and magazine insertion services.',
    longDescription: 'Distribute your promotional materials through newspaper and magazine insertions to reach broad audiences.',
    features: [
      'Newspaper Insertion',
      'Magazine Insertion',
      'Targeted Publications',
      'Design Support',
      'Bulk Distribution',
      'Wide Reach'
    ],
    benefits: [
      'Broad Audience Reach',
      'Demographic Targeting',
      'High Credibility',
      'Multiple Formats',
      'Print + Digital',
      'Cost-Effective'
    ],
    category: 'offline'
  },
  'cafe-gym-ads': {
    title: 'Advertisements In Cafes Gyms & Super Markets',
    description: 'Strategic advertising in fitness and retail locations.',
    longDescription: 'Reach health-conscious and shopping audiences with ads in cafes, gyms, and supermarkets.',
    features: [
      'Location Selection',
      'Display Setup',
      'Promotional Stands',
      'Sampling Support',
      'High Traffic Areas',
      'Lifestyle Targeting'
    ],
    benefits: [
      'Lifestyle-Focused Audience',
      'Health-Conscious Demographic',
      'High Engagement',
      'Multiple Touchpoints',
      'Impulse Purchase Opportunity',
      'Regular Exposure'
    ],
    category: 'offline'
  },
  'atm-ads': {
    title: 'Advertisement in ATMs',
    description: 'Advertising on ATM screens and kiosks.',
    longDescription: 'Reach customers during their financial transactions with targeted ATM advertising.',
    features: [
      'Screen Advertising',
      'Receipt Advertising',
      'Display Options',
      'Multiple Placements',
      'Captive Audience',
      'Financial Segment'
    ],
    benefits: [
      'Captive Attention',
      'Financial Segment Targeting',
      'Multiple Impressions',
      'Brand Recall',
      'Cost-Effective',
      'Unique Placement'
    ],
    category: 'offline'
  },
  'auto-rickshaw-ads': {
    title: 'Auto Rickshaw Advertising',
    description: 'Mobile advertising on auto-rickshaws.',
    longDescription: 'Advertise on auto-rickshaws that cover extensive routes and reach local audiences daily.',
    features: [
      'Vehicle Wraps',
      'Mobile Advertising',
      'Route Coverage',
      'Local Targeting',
      'Multiple Vehicles',
      'Daily Exposure'
    ],
    benefits: [
      'Mobile Reach',
      'Local Market Penetration',
      'Daily Impressions',
      'Cost-Effective',
      'Wide Coverage',
      'Quick Response'
    ],
    category: 'offline'
  },
  'magazine-ads': {
    title: 'Advertisement in Magazines',
    description: 'Premium magazine advertising for targeted readership.',
    longDescription: 'Reach magazine readers with strategic full-page or partial advertisements in leading publications.',
    features: [
      'Magazine Selection',
      'Ad Design',
      'Multiple Placements',
      'Demographic Targeting',
      'Long Shelf Life',
      'Premium Positioning'
    ],
    benefits: [
      'Targeted Readership',
      'Premium Association',
      'Long Shelf Life',
      'High-Quality Audience',
      'Detailed Messaging',
      'Professional Credibility'
    ],
    category: 'offline'
  },
  'parking-ads': {
    title: 'Advertising in Public & Private Parking Lots',
    description: 'Strategic advertising in parking facilities.',
    longDescription: 'Reach car owners with targeted advertising in public and private parking lots.',
    features: [
      'Parking Lot Banners',
      'Wall Advertising',
      'Floor Displays',
      'Gate Signage',
      'Captive Audience',
      'Premium Placement'
    ],
    benefits: [
      'Affluent Audience',
      'Vehicle Owners',
      'Extended Viewing Time',
      'Urban Market',
      'Local Targeting',
      'Multiple Exposures'
    ],
    category: 'offline'
  },
  'branding-rebranding': {
    title: 'Branding Re-Branding',
    description: 'Complete branding and rebranding solutions.',
    longDescription: 'We help you create or refresh your brand identity with comprehensive branding and rebranding strategies.',
    features: [
      'Brand Strategy',
      'Logo Design',
      'Brand Guidelines',
      'Visual Identity',
      'Brand Messaging',
      'Launch Strategy'
    ],
    benefits: [
      'Strong Brand Identity',
      'Market Differentiation',
      'Customer Recognition',
      'Brand Evolution',
      'Market Positioning',
      'Growth Foundation'
    ],
    category: 'offline'
  },
  'corporate-gifts': {
    title: 'Corporate Gifts',
    description: 'Customized corporate gift solutions.',
    longDescription: 'We provide thoughtfully curated corporate gifts that strengthen client and employee relationships.',
    features: [
      'Gift Selection',
      'Customization',
      'Branding Options',
      'Packaging Design',
      'Bulk Orders',
      'Delivery Support'
    ],
    benefits: [
      'Client Appreciation',
      'Brand Recall',
      'Relationship Building',
      'Professional Image',
      'Employee Morale',
      'Loyalty Enhancement'
    ],
    category: 'offline'
  },
  'corporate-training': {
    title: 'Corporate Training Services',
    description: 'Professional corporate training and development programs.',
    longDescription: 'We provide tailored corporate training programs to develop employee skills and competencies.',
    features: [
      'Training Design',
      'Expert Trainers',
      'Customized Programs',
      'On-Site or Virtual',
      'Assessment & Feedback',
      'Certification Options'
    ],
    benefits: [
      'Improved Productivity',
      'Employee Skill Development',
      'Better Performance',
      'Team Building',
      'Reduced Turnover',
      'Competitive Advantage'
    ],
    category: 'offline'
  },
  'event-management': {
    title: 'Event Management',
    description: 'Full-service event management and execution.',
    longDescription: 'We plan and execute memorable events that leave lasting impressions on your audience.',
    features: [
      'Event Planning',
      'Venue Selection',
      'Vendor Coordination',
      'On-Site Management',
      'Audio/Visual Setup',
      'Post-Event Analysis'
    ],
    benefits: [
      'Professional Execution',
      'Brand Experience',
      'Audience Engagement',
      'Network Building',
      'Market Buzz',
      'Measurable Results'
    ],
    category: 'offline'
  },
  'fm-campaigns': {
    title: 'FM Campaigns',
    description: 'Radio advertising campaigns on FM channels.',
    longDescription: 'Reach audiences through engaging FM radio advertising campaigns.',
    features: [
      'Radio Spot Creation',
      'Channel Selection',
      'Time Slot Booking',
      'Creative Production',
      'Campaign Management',
      'Listener Analytics'
    ],
    benefits: [
      'Mass Reach',
      'Frequency Building',
      'Audio Branding',
      'Cost-Effective',
      'Listener Engagement',
      'Quick Launch'
    ],
    category: 'offline'
  },
  'fabrications': {
    title: 'Fabrications',
    description: 'Custom fabrication services for marketing materials.',
    longDescription: 'We create custom fabricated structures and displays for your marketing and branding needs.',
    features: [
      'Custom Design',
      'Material Selection',
      'Structural Engineering',
      'Installation Support',
      'Quality Assurance',
      'Maintenance Support'
    ],
    benefits: [
      'Unique Displays',
      'Brand Differentiation',
      'Long-Lasting',
      'Professional Appeal',
      'Customization',
      'Durable Materials'
    ],
    category: 'offline'
  },
  'hoarding-services': {
    title: 'Hoarding Services',
    description: 'Strategic billboard and hoarding advertising.',
    longDescription: 'Maximize brand visibility with strategically placed billboards and hoardings in high-traffic areas.',
    features: [
      'Prime Locations',
      'Design Services',
      'Installation',
      'Maintenance',
      'Size Options',
      'Long-Term Placements'
    ],
    benefits: [
      'Maximum Visibility',
      'High Traffic Areas',
      'Brand Awareness',
      'Large Format Impact',
      'Long-Term Exposure',
      'Cost-Effective'
    ],
    category: 'offline'
  },
  'marketing-collaterals': {
    title: 'Marketing Collaterals',
    description: 'Professional marketing collateral materials.',
    longDescription: 'We design and produce comprehensive marketing collateral materials that represent your brand professionally.',
    features: [
      'Brochure Design',
      'Business Cards',
      'Letterheads',
      'Flyers & Posters',
      'Packaging Design',
      'Printing Services'
    ],
    benefits: [
      'Professional Image',
      'Brand Consistency',
      'Increased Credibility',
      'Marketing Effectiveness',
      'Print Quality',
      'Comprehensive Solutions'
    ],
    category: 'offline'
  },
  'startup-marketing': {
    title: 'Marketing Services for Start-ups',
    description: 'Tailored marketing solutions for startups.',
    longDescription: 'We provide cost-effective, growth-focused marketing services designed specifically for startups.',
    features: [
      'Growth Strategy',
      'Digital Marketing',
      'Brand Building',
      'Social Media',
      'Content Marketing',
      'Analytics'
    ],
    benefits: [
      'Affordable Solutions',
      'Rapid Growth',
      'Market Traction',
      'Brand Awareness',
      'Cost Efficiency',
      'Scalability'
    ],
    category: 'offline'
  },
  'photographic-services': {
    title: 'Photographic Services',
    description: 'Professional photography for all occasions.',
    longDescription: 'Our photography services capture your brand, products, and events in stunning visual detail.',
    features: [
      'Product Photography',
      'Event Photography',
      'Corporate Photography',
      'Editing Services',
      'Photo Retouching',
      'Digital Delivery'
    ],
    benefits: [
      'Professional Quality',
      'High-Impact Visuals',
      'Brand Representation',
      'Engagement Increase',
      'Versatile Usage',
      'Premium Feel'
    ],
    category: 'offline'
  },
  'pr-services': {
    title: 'PR Services',
    description: 'Comprehensive public relations services.',
    longDescription: 'We manage your public image and media relations to build brand credibility and positive reputation.',
    features: [
      'Media Relations',
      'Press Releases',
      'Crisis Management',
      'Event Publicity',
      'Media Pitch',
      'Coverage Tracking'
    ],
    benefits: [
      'Media Coverage',
      'Brand Credibility',
      'Crisis Management',
      'Thought Leadership',
      'Stakeholder Trust',
      'Market Awareness'
    ],
    category: 'offline'
  },
  'printing-services': {
    title: 'Printing Services',
    description: 'High-quality printing services for all materials.',
    longDescription: 'We provide professional printing services for business collaterals, promotional materials, and packaging.',
    features: [
      'Offset Printing',
      'Digital Printing',
      'Large Format Printing',
      'Finishing Services',
      'Quality Assurance',
      'Fast Turnaround'
    ],
    benefits: [
      'Professional Quality',
      'Cost-Effective',
      'Multiple Options',
      'Fast Delivery',
      'Bulk Capabilities',
      'Premium Finishes'
    ],
    category: 'offline'
  },
  'retail-advertising': {
    title: 'Retail Advertising',
    description: 'Point-of-sale advertising and retail promotions.',
    longDescription: 'We create impactful in-store advertising that drives retail sales and increases product visibility.',
    features: [
      'POS Display',
      'Shelf Talkers',
      'Danglers',
      'Floor Graphics',
      'Promotional Stands',
      'Sampling Setup'
    ],
    benefits: [
      'Impulse Purchases',
      'Product Visibility',
      'Sales Increase',
      'Customer Attention',
      'Promotional Support',
      'Brand Presence'
    ],
    category: 'offline'
  },
  'real-estate-videography': {
    title: 'Real Estate Videography',
    description: 'Professional real estate video production.',
    longDescription: 'We create compelling video content that showcases properties and attracts qualified buyers.',
    features: [
      'Property Walkthroughs',
      '360 Videos',
      'Drone Footage',
      'Virtual Tours',
      'Professional Editing',
      'Listing Optimization'
    ],
    benefits: [
      'Increased Inquiries',
      'Better Property Showcase',
      'Faster Sales',
      'Competitive Edge',
      'Modern Presentation',
      'Higher Engagement'
    ],
    category: 'offline'
  },
  'signage': {
    title: 'Signage',
    description: 'Professional signage design and installation.',
    longDescription: 'We design and install eye-catching signage that effectively communicates your brand message.',
    features: [
      'Signage Design',
      'Various Materials',
      'Installation Services',
      'Maintenance Support',
      'Custom Solutions',
      'Lighting Options'
    ],
    benefits: [
      'Brand Visibility',
      'Wayfinding',
      'Professional Image',
      'Customer Attraction',
      'Long-Term Investment',
      'Durable Materials'
    ],
    category: 'offline'
  },
  'washroom-advertising': {
    title: 'Washroom Advertising',
    description: 'Strategic advertising in washroom facilities.',
    longDescription: 'Reach audiences in a captive environment with targeted washroom advertising.',
    features: [
      'Mirror Advertising',
      'Wall Displays',
      'Dispenser Advertising',
      'Premium Locations',
      'Targeted Audience',
      'Frequent Exposure'
    ],
    benefits: [
      'Captive Attention',
      'High Visibility',
      'Frequent Exposure',
      'Targeted Demographics',
      'Premium Placement',
      'Cost-Effective'
    ],
    category: 'offline'
  }
};
