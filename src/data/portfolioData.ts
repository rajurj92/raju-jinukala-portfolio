export interface MetricItem {
  id: string;
  kicker: string;
  value: string;
  unit: string;
  description: string;
  accent: 'lime' | 'pink' | 'cyan' | 'neutral';
  iconName: 'calendar' | 'code' | 'aspect' | 'layout';
}

export interface SkillCategory {
  id: string;
  title: string;
  level: string;
  proficiency: number;
  description: string;
  accent: 'lime' | 'pink' | 'cyan' | 'neutral';
  skills: string[];
  iconName: 'html' | 'js' | 'design' | 'tools';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  isCurrent?: boolean;
  bullets: string[];
  tags?: string[];
}

export interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  accent: 'lime' | 'cyan';
  codeFileName: string;
  codeSnippet: string;
  highlights: string[];
  liveUrl?: string;
}

export const PROFILE = {
  name: 'Raju Jinukala',
  initials: 'RJ',
  versionBadge: 'v2025',
  roleHeadline: 'UI Developer | React.js | JavaScript | HTML5 | CSS3 | Bootstrap',
  location: 'Hyderabad, Telangana',
  timezone: 'IST (UTC +5:30)',
  email: 'rajurj92@gmail.com',
  phone: '+91-9000297978',
  phoneHref: 'tel:+919000297978',
  linkedinUrl: 'https://linkedin.com/in/raju-jinukala-019152b5',
  linkedinDisplay: 'linkedin.com/in/raju-jinukala-019152b5',
  availability: 'Available · Immediate / Negotiable',
  totalExperience: '15+ Years',
  dedicatedUiExperience: '~5 Years',
  summaryShort:
    'UI/Frontend Developer with 15+ years of overall professional experience, including ~5 years in UI-focused roles. Specialized in bridging Figma designs into production-ready responsive interfaces, creating reusable client-facing React presentation components, and engineering mobile-first responsive web apps with pixel-precision.',
  summaryQuote:
    'UI/Frontend Developer with 15+ years of overall professional experience across project operations, frontend UI development and graphic design, including ~5 years in UI-focused roles.',
  summaryDetails:
    'Strong foundation in HTML5, CSS3, Bootstrap, and Responsive Web Design, with intermediate working knowledge of JavaScript and React.js. Experienced in translating Figma designs into responsive interfaces and developing client-facing UI components using React.js and React-Bootstrap.',
  technicalScope:
    'Professional React work has focused primarily on component development, reusable UI, and presentation-layer implementation rather than complex application logic or backend state graphs. Skilled in creating pixel-faithful interfaces that match visual design mockups while maintaining fluid responsiveness.',
};

export const MARQUEE_ITEMS = [
  'RAJU JINUKALA · UI CRAFTSMAN',
  'FIGMA TO PIXEL-PERFECT CODE',
  'REACT.JS PRESENTATION ARCHITECTURE',
  'MOBILE-FIRST RESPONSIVE PERFECTION',
  '15+ YRS OVERALL EXP · ~5 YRS DEDICATED UI',
  'READY FOR NEW ROLES',
];

export const HERO_METRICS: MetricItem[] = [
  {
    id: 'stability',
    kicker: '01 · Stability',
    value: '15+',
    unit: 'Years Overall',
    description: 'Feb 2011 – Present across project ops, UI dev & graphic design.',
    accent: 'lime',
    iconName: 'calendar',
  },
  {
    id: 'frontend',
    kicker: '02 · Frontend',
    value: '5+',
    unit: 'Years Dedicated UI',
    description: 'Hands-on frontend UI across KSM, Leisure Play & Eightfolds.',
    accent: 'pink',
    iconName: 'code',
  },
  {
    id: 'integrity',
    kicker: '03 · Design Integrity',
    value: '100%',
    unit: 'Pixel Precision',
    description: 'Direct token inspection, component slicing & responsive delivery.',
    accent: 'cyan',
    iconName: 'aspect',
  },
  {
    id: 'specialty',
    kicker: '04 · Specialty',
    value: 'React',
    unit: 'Components',
    description: 'Modular presentation layer, reusable UI widgets & layout trees.',
    accent: 'neutral',
    iconName: 'layout',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend-core',
    title: 'Frontend Core',
    level: 'Advanced',
    proficiency: 95,
    description: 'Foundation of semantic markup, cascade mastery, and fluid screen adaptation.',
    accent: 'lime',
    skills: ['HTML5', 'CSS3', 'Bootstrap 4/5', 'React-Bootstrap', 'Responsive Design'],
    iconName: 'html',
  },
  {
    id: 'js-react',
    title: 'JavaScript & React',
    level: 'Intermediate',
    proficiency: 78,
    description: 'Componentization, JSX patterns, DOM events, and client presentation layer.',
    accent: 'pink',
    skills: ['React.js', 'JavaScript (ES6)', 'Reusable Components', 'Props & State'],
    iconName: 'js',
  },
  {
    id: 'design-to-code',
    title: 'Design to Code',
    level: 'Expert',
    proficiency: 92,
    description: 'Translating complex design specs into matching frontend templates.',
    accent: 'cyan',
    skills: ['Figma Inspection', 'Design Tokens', 'Adobe Photoshop', 'Asset Optimization'],
    iconName: 'design',
  },
  {
    id: 'tools-workflow',
    title: 'Tools & Workflow',
    level: 'Practitioner',
    proficiency: 85,
    description: 'Version control, inspection utilities, responsive testing, and tooling.',
    accent: 'neutral',
    skills: ['Git & GitHub', 'VS Code', 'Chrome DevTools', 'NPM Workflow'],
    iconName: 'tools',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'ksm',
    role: 'UI Developer / React UI Developer',
    company: 'KSM Technologies Pvt Ltd',
    period: 'Feb 2025 – Present',
    location: 'Hyderabad, Telangana',
    isCurrent: true,
    bullets: [
      'Develop responsive user interfaces for client projects using React.js, React-Bootstrap, HTML5 and CSS3.',
      'Create and maintain reusable React components to implement clean page layouts and recurring UI design patterns.',
      'Translate Figma designs and technical UI requirements into highly responsive, visually consistent web interfaces.',
      'Utilize React-Bootstrap component libraries and styling utilities to maintain uniformity across devices.',
      'Collaborate cross-functionally with team members to clarify UI constraints and resolve layout regressions.',
    ],
    tags: ['React.js', 'React-Bootstrap', 'HTML5 / CSS3', 'Figma to Code'],
  },
  {
    id: 'indonex',
    role: 'UI / UX Developer',
    company: 'Indonex Health Analytics Pvt Ltd',
    period: 'Apr 2018 – 2024',
    bullets: [
      'Created and edited graphic design materials, wireframes, and digital visual assets for healthcare reporting.',
      'Engineered clean visual layouts, managed frequent design revisions, and prepared high-density visual assets.',
      'Incorporated continuous stakeholder feedback and adjusted multi-device presentation assets.',
    ],
  },
  {
    id: 'leisure-play',
    role: 'UI Developer',
    company: 'Leisure Play Pvt Ltd',
    period: 'Nov 2016 – Dec 2017',
    bullets: [
      'Developed mobile-first responsive web interfaces using HTML, CSS3 and Bootstrap based on visual project briefs.',
    ],
  },
  {
    id: 'eightfolds',
    role: 'Assistant Graphic Designer & Frontend Dev',
    company: 'Eightfolds Software Solutions Pvt Ltd',
    period: 'Nov 2014 – Oct 2016',
    bullets: [
      'Created and updated website layouts using HTML5, CSS3, and Bootstrap based on visual requirements.',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'ksm-portal',
    kicker: 'KSM Client Portal · React',
    title: 'Client-Facing React UI Components',
    subtitle: 'Modular design tokens & reusable widgets',
    description:
      'Built reusable, theme-aware UI elements for client-facing applications using React-Bootstrap, HTML5, and CSS3, maintaining crisp layout alignment across breakpoints.',
    imageUrl: '/assets/aistudio/OTS_-_Partner_Client_-_FREE_Report_f2fa5a74.png',
    imageAlt: 'Client-facing React UI dashboard showing Tax Shield risk gauge and federal liability report',
    liveUrl: 'https://optimataxrelief.com/',
    tags: ['React.js', 'React-Bootstrap', 'HTML5/CSS3'],
    accent: 'lime',
    codeFileName: 'ClientMetricCard.tsx',
    codeSnippet: `import React from 'react';
import { Card, Badge } from 'react-bootstrap';

interface MetricCardProps {
  title: string;
  value: string;
  status: 'On Track' | 'Delivered';
}

export const ClientMetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  status,
}) => (
  <Card className="h-100 border-2 shadow-sm rounded-4">
    <Card.Body className="d-flex flex-column justify-content-between">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="text-muted small fw-semibold">{title}</span>
        <Badge bg={status === 'Delivered' ? 'info' : 'success'}>
          {status}
        </Badge>
      </div>
      <h3 className="fw-bold mb-0">{value}</h3>
    </Card.Body>
  </Card>
);`,
    highlights: [
      'Direct Figma spacing & typography token translation',
      'Reusable React-Bootstrap layout primitives',
      'Cross-device responsiveness verified in Chrome DevTools',
    ],
  },
  {
    id: 'responsive-framework',
    kicker: 'CardiacCloud AI Client Portal Web UI · Bootstrap',
    title: 'Responsive Website UI Framework',
    subtitle: 'Mobile-first reflow & cross-browser consistency',
    description:
      'Developed mobile-first website interfaces using HTML5, CSS3, and Bootstrap based on visual mockups, ensuring high device fidelity from desktop monitors to mobile screens.',
    imageUrl: '/assets/aistudio/31_8bb1a14a.png',
    imageAlt: 'CardiacCloudAI cardiac monitoring software web interface on laptop mockup',
    liveUrl: 'https://cardiaccloud.com/cardiac-monitoring-software/',
    tags: ['HTML5/CSS3', 'Bootstrap', 'Photoshop'],
    accent: 'cyan',
    codeFileName: 'ResponsiveNavbar.tsx',
    codeSnippet: `import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

export const ResponsiveNavbar: React.FC = () => (
  <Navbar expand="lg" bg="dark" variant="dark" className="py-3 border-bottom">
    <Container>
      <Navbar.Brand href="#overview" className="fw-bold tracking-tight">
        Raju.UI
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="primary-nav" />
      <Navbar.Collapse id="primary-nav">
        <Nav className="ms-auto align-items-lg-center gap-lg-3">
          <Nav.Link href="#features">Features</Nav.Link>
          <Nav.Link href="#pricing">Solutions</Nav.Link>
          <Button variant="info" size="sm" className="fw-semibold">
            Get Started
          </Button>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);`,
    highlights: [
      'Mobile-first CSS3 breakpoints and fluid Bootstrap grid',
      'Optimized Photoshop assets for crisp retina rendering',
      'Consistent navigation collapse and accessible focus order',
    ],
  },
];

export const FOUNDATIONS = {
  earlyRole: {
    title: 'Project Operations Supervisor',
    company: 'Srinivasa Electricals',
    period: 'Feb 2011 – Jul 2014',
    bullets: [
      'Maintained and updated electrical tender details, project contracts, and compliance logs.',
      'Arranged, dispatched, and coordinated field manpower for highway electrical pole installation works.',
      'Coordinated directly with GHMC Circle Audit Offices regarding pending bill verification and payment tracking.',
    ],
  },
  education: {
    badge: 'Graduation (2007 – 2010)',
    degree: 'B.Sc in Biotechnology',
    university: 'Kakatiya University',
    description:
      'Analytical and scientific problem-solving methodology translated into structured web frontend development.',
    noticePeriod: 'Immediate / Negotiable',
  },
};
