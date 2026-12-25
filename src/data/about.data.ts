import {
  Compass,
  Cpu,
  Factory,
  Leaf,
  Lock,
  ShieldCheck,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface AboutStat {
  label: string;
  value: number;
  decimals?: number;
  suffix: string;
  detail: string;
}

export interface CoreValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PillarItem {
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  icon: LucideIcon;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export const aboutStory = {
  eyebrow: 'Company Story',
  title: 'Twenty-Five Years of Uncompromising Precision',
  paragraphs: [
    'Founded in 1999 as a specialist Swiss-type machining workshop, Vectra Precision was built on a singular conviction: mission-critical industries cannot afford dimensional ambiguity.',
    'Today, we operate 180,000 sq. ft. of climate-controlled autonomous production across three continents—partnering with aerospace primes, electric powertrain leaders, and energy infrastructure operators to deliver zero-defect components at scale.',
  ],
  image: {
    src: '/images/scenes/scene-2-engineers-quality.jpg',
    alt: 'Vectra Precision engineers inspecting CNC components with digital metrology calipers',
  },
} as const;

export const missionVision = {
  mission: {
    eyebrow: 'Our Mission',
    title: 'Engineer Zero-Defect Production at Global Scale',
    description:
      'To empower global industrial leaders with micron-level CNC manufacturing, transparent digital metrology, and resilient supply-chain execution—turning complex CAD geometries into flight-ready and field-proven hardware.',
    icon: Target,
  },
  vision: {
    eyebrow: 'Our Vision',
    title: 'Define the Autonomous Standard of Modern Industry',
    description:
      'To set the global benchmark for carbon-neutral, lights-out precision manufacturing—where closed-loop robotics, real-time SPC telemetry, and metallurgical mastery converge without waste.',
    icon: Compass,
  },
} as const;

export const aboutStats: readonly AboutStat[] = [
  {
    label: 'Years Experience',
    value: 25,
    suffix: '+',
    detail: 'Decades delivering mission-critical hardware',
  },
  {
    label: 'Projects Completed',
    value: 500,
    suffix: '+',
    detail: 'Aerospace, automotive & energy programs',
  },
  {
    label: 'Clients Served',
    value: 180,
    suffix: '+',
    detail: 'Global OEMs & Tier-1 engineering partners',
  },
  {
    label: 'Production Capacity',
    value: 1.2,
    decimals: 1,
    suffix: 'M+',
    detail: 'Precision units machined annually',
  },
  {
    label: 'Countries Served',
    value: 42,
    suffix: '',
    detail: 'Active export & bonded logistics corridors',
  },
];

export const coreValues: readonly CoreValueItem[] = [
  {
    title: 'Precision Without Compromise',
    description:
      'Every micron is verified. Our climate-controlled metrology labs validate tolerances down to ±0.002 mm before any lot leaves the floor.',
    icon: ShieldCheck,
  },
  {
    title: 'Accountability at Every Stage',
    description:
      'Full lot traceability from certified raw billet to final surface treatment, backed by AS9100D and ISO 9001:2015 documentation.',
    icon: Lock,
  },
  {
    title: 'Velocity Through Automation',
    description:
      '24/7 lights-out palletized machining cells compress lead times without sacrificing surface finish or structural integrity.',
    icon: Zap,
  },
  {
    title: 'Sustainable Stewardship',
    description:
      'Closed-loop coolant filtration, 94% alloy chip reclamation, and solar-assisted facilities minimize industrial footprint.',
    icon: Leaf,
  },
];

export const strategicPillars: readonly PillarItem[] = [
  {
    eyebrow: 'Manufacturing Excellence',
    title: 'Autonomous 5-Axis Production',
    description:
      'Simultaneous 5-axis milling, mill-turn centers, and robotic pallet pools operate under continuous spindle-load monitoring for repeatable Tier-1 output.',
    metric: '±0.002 mm Repeatability',
    icon: Factory,
  },
  {
    eyebrow: 'Innovation',
    title: 'Digital Twin & In-Line Metrology',
    description:
      'Every toolpath is simulated against thermal drift and harmonic vibration prior to cutting, paired with automated CMM probing on every critical bore.',
    metric: '24h DFM Review',
    icon: Cpu,
  },
  {
    eyebrow: 'Sustainability',
    title: 'Circular Metallurgy & Clean Power',
    description:
      'Titanium, Inconel, and aerospace aluminum swarf is segregated at the spindle and returned directly to certified mill partners with zero landfill waste.',
    metric: '94% Alloy Reclamation',
    icon: Leaf,
  },
];

export const companyTimeline: readonly TimelineMilestone[] = [
  {
    year: '1999',
    title: 'Foundation in Precision Turning',
    description:
      'Established as a boutique high-tolerance machining cell serving European hydraulic and medical instrumentation OEMs.',
  },
  {
    year: '2007',
    title: 'AS9100 Aerospace Qualification',
    description:
      'Commissioned our first temperature-stabilized Zeiss CMM metrology lab and achieved full aerospace quality certification.',
  },
  {
    year: '2015',
    title: 'Lights-Out 5-Axis Automation',
    description:
      'Deployed integrated robotic pallet systems enabling continuous 24/7 unmanned production across titanium and nickel-alloy lines.',
  },
  {
    year: '2021',
    title: 'Net-Zero Facility Expansion',
    description:
      'Transitioned primary manufacturing campuses to 80% solar microgrid power and closed-loop water-soluble coolant systems.',
  },
  {
    year: '2026',
    title: 'Global Industry 4.0 Network',
    description:
      'Operating synchronized smart factories across 3 continents with real-time digital thread traceability for 42+ export markets.',
  },
];
