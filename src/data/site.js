// All page copy lives here, so text changes never touch a component.

export const SITE_URL = 'https://nexusanalytica.com'

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Products', href: '#products' },
  { label: 'Success Stories', href: '#stories' },
  { label: 'News', href: '#news' },
]

export const careersUrl = 'https://careers.nexusanalytica.com/jobs'

export const focusAreas = [
  'Green Hydrogen (P2X)',
  'E-Mobility',
  'Renewable Energy (RE)',
  'Energy Consultancy',
  'Climate Change & Energy',
]

export const about = {
  statement:
    'Nexus Analytica is an SME specializing in consultancy services and data-driven solutions with a strong focus on the energy and industrial sectors. Our team comprises a diverse group of international energy experts and researchers, all driven by a common goal: to revolutionize the energy landscape in the MENA region.',
  stats: [
    { value: 9, label: 'Thematic areas of expertise' },
    { value: 3, label: 'Digital products' },
    { value: 31, label: 'Strategic partners' },
    { value: 2, label: 'Offices: Cairo and Amsterdam' },
  ],
  pillars: [
    {
      title: 'Mission',
      text: 'Our mission centers around research, capacity development, knowledge transfer, and the deployment of innovative digital & AI solutions, all aimed at transforming the energy sector.',
    },
    {
      title: 'Edge',
      text: 'Our main competitive edge lies in our deep understanding of the challenges and opportunities in the evolving energy sector.',
    },
    {
      title: 'Expertise',
      text: 'Our expertise spans statistical data analytics, energy systems modeling and simulation, and strategic consultancy for both public and private entities.',
    },
  ],
}

export const topics = [
  {
    glyph: 'hydrogen',
    title: 'Power-to-X (Green Hydrogen)',
    text: 'We actively work with public and private entities to foster widespread adoption of green hydrogen via knowledge-sharing, partnerships, and advocacy, while partnering with governments and industry stakeholders to create a conducive environment for sustainable energy transformation.',
  },
  {
    glyph: 'renewables',
    title: 'Integration of Renewable Energy',
    text: 'We specialize in analyzing the technical challenges resulting from the integration of vRE into the utility grid and its impact on the operation of conventional power resources, using Mathworks Simulink, Siemens PSS®E and PowerFactory DIgSILENT.',
  },
  {
    glyph: 'mobility',
    title: 'E-mobility',
    text: 'Our expertise lies in the development of ramp-up models, design of tariff structures, applications of vehicle-to-grid (V2G), policy drafting, EVs optimal charge scheduling and battery management, in addition to analysis of the LV and MV networks via stress tests.',
  },
  {
    glyph: 'emissions',
    title: 'Greenhouse Gas Management',
    text: 'Our expertise involves greenhouse gas (GHG) emissions management, by which we support entities in establishing effective frameworks for managing, monitoring, and reducing their carbon footprints.',
  },
  {
    glyph: 'data',
    title: 'Big Data in Energy Systems',
    text: 'We employ ML algorithms in various areas in energy systems, including consumer load profiling, preventative maintenance of PV and wind farms, load forecasting, theft detection, among others.',
  },
  {
    glyph: 'market',
    title: 'Energy Market Analysis',
    text: 'At the core of our expertise lies energy market analysis across various scales. Our proprietary algorithms delve into the intricate interplay of variables impacting supply and demand, offering invaluable insights for strategic energy planning.',
  },
  {
    glyph: 'strategy',
    title: 'Strategic Energy Consultancy',
    text: 'Our seasoned experts navigate the complex landscape of energy dynamics, guiding you towards informed decisions and sustainable solutions. From market analysis to performance optimization, we empower your journey towards a resilient and efficient energy future.',
  },
  {
    glyph: 'policy',
    title: 'Energy Policies & Regulations',
    text: 'We provide technical and economic assessment to help our partners understand the impacting decision of policies and regulations on the regional and national level such as market liberalization, and renewables tariffs.',
  },
  {
    glyph: 'grid',
    title: 'Smart Grids Optimization',
    text: 'We are at the forefront of optimizing grid performance and stability for our clients from utilities and distribution companies. Our solutions integrate cutting-edge technologies to optimize grid performance, enhance reliability, and enable efficient energy management.',
  },
]

export const products = [
  {
    id: 'charge',
    name: 'Nexus Charge',
    kind: 'EV charging platform',
    headline: 'The first user-to-user EV charging platform in Africa and the MENA region.',
    text: 'Charging station owners register their charging port, set up a preferred billing method and are ready to go. EV owners use the map to locate the nearest charging station, navigate to it and start charging.',
    features: [
      'Private charger listings',
      'Secure payment system',
      'Real-time charger availability',
      'Income tracking and reporting',
      'Charging session management',
      '24/7 customer support',
    ],
    url: `${SITE_URL}/products/nexus-charge/`,
  },
  {
    id: 'monitor',
    name: 'Nexus Monitor',
    edition: 'RE Edition',
    kind: 'Renewable asset monitoring',
    headline: 'Powering tomorrow, monitoring today.',
    text: 'Our machine learning and AI-powered diagnostics platform provides remote real-time monitoring of renewable energy assets. Service providers, managers, and operations & maintenance teams track KPIs and performance metrics at a glance.',
    features: [
      'Integrated system for all farms',
      'Condition monitoring',
      'AI failure prediction',
      'AI-based reporting',
      'Secured on-premise system',
      'Full real-time visibility',
    ],
    url: `${SITE_URL}/products/nexus-monitor-re-edition/`,
  },
  {
    id: 'industrial',
    name: 'Nexus Monitor',
    edition: 'Industrial Edition',
    kind: 'Industrial energy management',
    headline: 'Empowering efficiency, energizing sustainability.',
    text: 'An AI-powered energy management platform which collects and analyzes accurate real-time industrial plant data. It highlights areas of energy inefficiency and provides solutions for increasing efficiency, reducing cost and improving sustainability.',
    features: [
      'Integrated system for all sensor data',
      'Condition monitoring',
      'Failure prediction',
      'AI-based reporting',
      'Secured on-premise system',
      'Cost reduction & revenue optimization',
    ],
    url: `${SITE_URL}/products/nexus-monitor-industrial-edition/`,
  },
]

export const storyFilters = [
  'Climate',
  'Consultancy',
  'E-Mobility',
  'Energy Planning',
  'Energy Policies',
  'Green Hydrogen',
  'IoT',
  'Renewable Energy',
  'Smart Grids',
]

const story = (title, slug, tags) => ({ title, tags, url: `${SITE_URL}/portfolio-item/${slug}/` })

export const stories = [
  story('E-Mobility Promotional Strategy of Botswana', 'e-mobility-promotional-strategy-of-botswana', ['E-Mobility']),
  story(
    'Strategic Consultancy to the Egyptian Electricity Regulator',
    'strategic-consultancy-to-the-egyptian-electricity-regulator',
    ['Consultancy', 'E-Mobility', 'Energy Policies'],
  ),
  story(
    'Development of Technical Specifications for New & Renewable Energy Authority (NREA), Egypt',
    'development-of-technical-specifications-for-new-renewable-energy-authority-nrea-egypt',
    ['Consultancy', 'Energy Policies', 'Renewable Energy'],
  ),
  story('Service Management & Operation Excellence', 'service-management-operation-excellence', [
    'Consultancy',
    'Energy Policies',
  ]),
  story(
    'Consultancy for Pre-development of NREA’s Land for Renewable Energy Projects Development',
    'empowering-renewable-energy-development',
    ['Climate', 'Consultancy', 'Renewable Energy'],
  ),
  story(
    'Unlocking Opportunities for Private Sector Participation in Electric Mobility Transition in Egypt',
    'advancing-electric-mobility',
    ['Consultancy', 'E-Mobility', 'Energy Planning', 'Energy Policies'],
  ),
  story('Greenhouse Gas Emissions Management Framework', '947', ['Climate', 'Consultancy']),
  story(
    'Update and Implementation Preparation of NCEDC Smart Grid Roadmap',
    'advancing-smart-grid-implementation',
    ['Consultancy', 'IoT', 'Smart Grids'],
  ),
  story('Procurement Support and Coordination Expert', 'procurement-for-energy-utilities', ['Consultancy']),
  story('Renewable Energy Planning for the Egyptian Electricity Sector', '934', [
    'Consultancy',
    'Energy Planning',
    'Renewable Energy',
  ]),
  story(
    'Yemen Renewable Energy Investment Planning and Design',
    'optimizing-yemens-energy-mix-for-sustainable-future',
    ['Consultancy', 'Energy Planning', 'Energy Policies'],
  ),
  story(
    'Building NREA’s O&M Capacities and Effective Management System',
    'enhancing-zafarana-wind-farms-performance-and-capabilities',
    ['Consultancy', 'Renewable Energy'],
  ),
  story('NREA Operations and Maintenance Monitoring and Analytics', 'zafarana-wind-farm-diagnostics', [
    'Consultancy',
    'IoT',
    'Renewable Energy',
  ]),
  story(
    'Development of a Roadmap for Green Hydrogen Ecosystem in the Suez Canal Economic Zone (SCZone) in Sokhna',
    '886',
    ['Consultancy', 'Energy Policies', 'Green Hydrogen', 'Renewable Energy'],
  ),
]

// `logo` is the file name (without .webp) in src/assets/partners.
export const partners = [
  { name: 'AFD', logo: 'afd' },
  { name: 'COWI', logo: 'cowi' },
  { name: 'DAI', logo: 'dai' },
  { name: 'Danish Energy Agency', logo: 'danish-energy-agency' },
  { name: 'DNV GL', logo: 'dnv' },
  { name: 'Ea Energy Analyses', logo: 'ea-energy-analyses' },
  { name: 'Firnas Shuman', logo: 'firnas' },
  { name: 'GIZ', logo: 'giz' },
  { name: 'IFC', logo: 'ifc' },
  { name: 'ECGS', logo: 'ecgs' },
  { name: 'EEHC', logo: 'eehc' },
  { name: 'EGAS', logo: 'egas' },
  { name: 'EgyptERA', logo: 'egyptera' },
  { name: 'European Union', logo: 'eu' },
  { name: 'Friedrich-Ebert-Stiftung', logo: 'friedrich' },
  { name: 'Madkour', logo: 'madkour' },
  { name: 'Ministry of Electricity', logo: 'ministry-of-electricity' },
  { name: 'MoERE', logo: 'moere' },
  { name: 'Ministry of Petroleum', logo: 'mop' },
  { name: 'NREA', logo: 'nrea' },
  { name: 'RES4Africa', logo: 'res4africa' },
  { name: 'Shell', logo: 'shell' },
  { name: 'STEG', logo: 'steg' },
  { name: 'UNIDO', logo: 'unido' },
  { name: 'RVO', logo: 'rvo' },
  { name: 'Siemens', logo: 'siemens' },
  { name: 'Swiss Confederation', logo: 'swiss' },
  { name: 'TomTom', logo: 'tomtom' },
  { name: 'The World Bank', logo: 'world-bank' },
  { name: 'TZ Energie', logo: 'tz-energie' },
  { name: 'UNDP', logo: 'undp' },
]

export const commitments = [
  {
    title: 'Energy transition and renewable energy',
    text: 'We are devoted to actively supporting and contributing to the global shift towards renewable and green energy solutions.',
  },
  {
    title: 'Climate change mitigation',
    text: 'We pledge to incorporate climate-conscious practices into our operations, projects, and strategies.',
  },
  {
    title: 'Empowering communities',
    text: 'Through partnerships, collaborations, and community engagement, we seek to empower communities to actively participate in the sustainable journey.',
  },
  {
    title: 'Digitalization and innovation',
    text: 'We are committed to harnessing cutting-edge technologies to drive efficiency, reduce environmental impact, and enhance the overall quality of our services.',
  },
  {
    title: 'Sustainable growth',
    text: 'We are committed to forging sustainable partnerships with stakeholders, clients, and communities that share our values.',
  },
  {
    title: 'Knowledge dissemination',
    text: 'We are dedicated to sharing our expertise, insights, and experiences with the wider community.',
  },
]

export const news = [
  {
    date: '2025-06-22',
    title: 'NEXUSGrid at Benban: Pioneering a Smarter, Sustainable Energy Future for Egypt',
    url: `${SITE_URL}/nexusgrid-at-benban-pioneering-a-smarter-sustainable-energy-future-for-egypt/`,
  },
  {
    date: '2025-02-27',
    title:
      'Nexus Analytica Supports Egypt’s First Standalone Battery Storage Projects (1500 MWh) and CPA Agreement with EETC and AMEA Power',
    url: `${SITE_URL}/nexus-analytica-supports-egypts-first-standalone-battery-storage-projects-1500-mwh-and-cpa-agreement-with-eetc-and-amea-power/`,
  },
  {
    date: '2024-10-30',
    title:
      'Nexus Analytica Partners with Helios Cars Driving the Future of Smart Energy for EV Integration in Tunisia through NexusGrid™',
    url: `${SITE_URL}/nexus-analytica-partners-with-helios-cars-driving-the-future-of-smart-energy-for-ev-integration-in-tunisia-through-nexusgrid/`,
  },
]

export const newsUrl = `${SITE_URL}/news/`

export const offices = [
  {
    city: 'Cairo',
    timeZone: 'Africa/Cairo',
    lines: ['Science and Innovation Park', 'Building 7, Cairo-Suez Rd', 'Cairo, Egypt'],
    phone: '+20 (0) 1111 579 526',
    tel: '+201111579526',
  },
  {
    city: 'Amsterdam',
    timeZone: 'Europe/Amsterdam',
    lines: ['Herengracht 449A', '1017BR Amsterdam', 'The Netherlands'],
    phone: '+31 (0) 208 905 552',
    tel: '+31208905552',
  },
]

export const contact = {
  // URL that accepts the contact form as a JSON POST. While this is empty the
  // form validates but tells the visitor it is not connected yet.
  formEndpoint: '',
}

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/company/nexus-analytica/' },
  { label: 'Facebook', url: 'https://www.facebook.com/NexusAnalytica' },
  { label: 'Twitter', url: 'https://twitter.com/AnalyticNexus' },
]

export const legal = [
  { label: 'Cookie Policy (EU)', url: `${SITE_URL}/cookie-policy-eu/` },
  { label: 'Data Privacy Policy', url: `${SITE_URL}/about-us/` },
]
