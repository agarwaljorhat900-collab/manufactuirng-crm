export interface ClientLogoItem {
  id: string;
  name: string;
  sector: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  program: string;
  rating: number;
}

export interface CaseStudyItem {
  id: string;
  code: string;
  sector: string;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  outcomeMetric: string;
  outcomeLabel: string;
}

export interface ProofStatItem {
  label: string;
  value: number;
  decimals?: number;
  suffix: string;
}

export const clientLogos: readonly ClientLogoItem[] = [
  { id: 'aero-dynamics', name: 'AERODYNAMICS', sector: 'Propulsion Systems' },
  { id: 'nordic-turbine', name: 'NORDIC TURBINE', sector: 'Power Generation' },
  { id: 'voltdrive-ev', name: 'VOLTDRIVE', sector: '800V E-Mobility' },
  { id: 'helix-robotics', name: 'HELIX ROBOTICS', sector: 'Industrial Automation' },
  { id: 'kronos-energy', name: 'KRONOS ENERGY', sector: 'Cryogenic Flow' },
  { id: 'strata-heavy', name: 'STRATA HEAVY', sector: 'Infrastructure' },
];

export const proofStats: readonly ProofStatItem[] = [
  { label: 'On-Time Global Delivery', value: 99.4, decimals: 1, suffix: '%' },
  { label: 'Client Audit Score', value: 4.9, decimals: 1, suffix: '/5' },
  { label: 'Lot Traceability', value: 100, suffix: '%' },
  { label: 'Tier-1 OEM Partners', value: 18, suffix: '+' },
];

export const clientTestimonials: readonly TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Vectra Precision reduced our Inconel 718 turbine rotor lead times by 42% while holding ±0.0018 mm profile tolerances across 1,400 consecutive flight-certified units.',
    author: 'Dr. Henrik Lindqvist',
    role: 'VP of Propulsion Manufacturing',
    company: 'Nordic Turbine AB',
    program: 'APU Rotor Series',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'Their 24-hour DFM review caught a critical thermal distortion risk in our 800V stator housing before tooling began. Zero helium-leak failures across three vehicle launches.',
    author: 'Elena Rostova',
    role: 'Director of Powertrain Engineering',
    company: 'VoltDrive Mobility',
    program: '800V Stator Jacket',
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'Moving our harmonic gear rings to Vectra’s lights-out 5-axis cells eliminated our assembly bottleneck. Their AS9102 FAIR metrology reports are the cleanest in our supply base.',
    author: 'Marcus Vance',
    role: 'Chief Operations Officer',
    company: 'Helix Robotics Inc.',
    program: 'Zero-Backlash Actuators',
    rating: 5,
  },
];

export const caseStudiesList: readonly CaseStudyItem[] = [
  {
    id: 'case-aerospace-rotor',
    code: 'CS-01',
    sector: 'Aerospace',
    title: 'Micron-Level Inconel Blisk Production',
    client: 'European Propulsion OEM',
    challenge:
      'Legacy 3-setup machining caused harmonic chatter and a 14% scrap rate on thin-walled Inconel 718 blades.',
    solution:
      'Transitioned to single-setup 5-axis simultaneous milling with adaptive spindle-load dampening and automated CMM probing.',
    outcomeMetric: '-42%',
    outcomeLabel: 'Cycle & Lead Time Reduction',
  },
  {
    id: 'case-ev-thermal',
    code: 'CS-02',
    sector: 'E-Mobility',
    title: 'Zero-Leak 800V Stator Thermal Jacket',
    client: 'Tier-1 Electric Drivetrain Manufacturer',
    challenge:
      'Thin-wall AlSi7Mg cooling channels exhibited micro-porosity leaks during high-pressure thermal cycling.',
    solution:
      'Redesigned datum clamping and implemented 100% automated helium mass-spectrometer leak validation per unit.',
    outcomeMetric: '0.00%',
    outcomeLabel: 'Field Leak Failures (50k+ Units)',
  },
  {
    id: 'case-cryogenic-valve',
    code: 'CS-03',
    sector: 'Renewable Energy',
    title: 'Liquid Hydrogen Cryogenic Valve Body',
    client: 'Clean-Hydrogen Infrastructure Operator',
    challenge:
      'Valve seats required Ra 0.2 µm mirror finish at -253 °C without galling or dimensional drift.',
    solution:
      'Executed cryogenic stress-relief cycles between roughing and finish hard-turning on 316L VIM/VAR bar stock.',
    outcomeMetric: '±0.002 mm',
    outcomeLabel: 'Verified Seat Concentricity',
  },
];
