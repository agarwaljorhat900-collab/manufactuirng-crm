import type { ProductCategory, ProductItem } from '@/types';

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  'All',
  'Aerospace',
  'E-Mobility',
  'Robotics',
  'Energy',
];

export const productsCatalog: readonly ProductItem[] = [
  {
    id: 'prod-turbine-rotor',
    sku: 'VP-TRB-5X',
    slug: '5-axis-inconel-turbine-rotor',
    name: '5-Axis Inconel Turbine Rotor',
    category: 'Aerospace',
    description:
      'Monolithic blisk and turbine rotor milled from certified Inconel 718 billet with micron-level airfoil profile accuracy and dynamic balancing.',
    image: {
      src: '/images/products/cnc-turbine-rotor.svg',
      alt: '5-Axis Inconel Turbine Rotor technical engineering render',
    },
    applications: [
      'Auxiliary power unit (APU) impellers',
      'High-RPM micro-turbine compressors',
      'Propulsion turbopump stages',
    ],
    specifications: [
      { label: 'Material', value: 'Inconel 718' },
      { label: 'Tolerance', value: '±0.002 mm' },
      { label: 'Surface', value: 'Ra 0.4 µm' },
      { label: 'Standard', value: 'AS9100D' },
    ],
    industries: ['Aerospace', 'Defense', 'Turbomachinery'],
  },
  {
    id: 'prod-hydraulic-manifold',
    sku: 'VP-HYD-900',
    slug: 'high-pressure-hydraulic-manifold',
    name: 'High-Pressure Hydraulic Manifold',
    category: 'Robotics',
    description:
      'Gun-drilled, cross-ported 5-axis hydraulic distribution block engineered for zero-leakage operation under extreme cyclic pressure.',
    image: {
      src: '/images/products/autonomous-manifold.svg',
      alt: 'High-Pressure Hydraulic Manifold precision assembly',
    },
    applications: [
      'Heavy-payload articulated robot actuators',
      'Electro-hydraulic servo test rigs',
      'Offshore subsea control modules',
    ],
    specifications: [
      { label: 'Material', value: '17-4PH Steel' },
      { label: 'Pressure', value: '420 bar' },
      { label: 'Tolerance', value: '±0.005 mm' },
      { label: 'Testing', value: '100% Helium' },
    ],
    industries: ['Robotics', 'Heavy Automation', 'Marine'],
  },
  {
    id: 'prod-ev-stator-housing',
    sku: 'VP-EVS-400',
    slug: 'liquid-cooled-ev-stator-housing',
    name: 'Liquid-Cooled EV Stator Housing',
    category: 'E-Mobility',
    description:
      'Thin-wall CNC-machined thermal jacket and motor housing featuring helical cooling channels for high-density electric drivetrains.',
    image: {
      src: '/images/products/ev-stator-housing.svg',
      alt: 'Liquid-Cooled EV Stator Housing CAD render',
    },
    applications: [
      '800V axial-flux traction motors',
      'Commercial EV inverter enclosures',
      'High-output aerospace e-propulsion',
    ],
    specifications: [
      { label: 'Alloy', value: 'AlSi7Mg-T6' },
      { label: 'Concentricity', value: '0.008 mm' },
      { label: 'Leak Rate', value: '< 10⁻⁶ mbar·l/s' },
      { label: 'Standard', value: 'IATF 16949' },
    ],
    industries: ['E-Mobility', 'Automotive', 'Powertrain'],
  },
  {
    id: 'prod-cryogenic-valve',
    sku: 'VP-CRV-316',
    slug: 'cryogenic-control-valve-body',
    name: 'Cryogenic Control Valve Body',
    category: 'Energy',
    description:
      'Precision-bored austenitic stainless steel valve housing stress-relieved for liquid hydrogen and LNG flow regulation.',
    image: {
      src: '/images/products/cryogenic-valve-body.svg',
      alt: 'Cryogenic Control Valve Body engineering schematic',
    },
    applications: [
      'Liquid hydrogen (LH2) transfer skids',
      'LNG liquefaction & metering trains',
      'Clean-energy turbine fuel metering',
    ],
    specifications: [
      { label: 'Material', value: '316L VIM/VAR' },
      { label: 'Temp Range', value: '-253 °C to +120 °C' },
      { label: 'Seat Finish', value: 'Ra 0.2 µm' },
      { label: 'Standard', value: 'ISO 15848-1' },
    ],
    industries: ['Hydrogen Energy', 'Cryogenics', 'Oil & Gas'],
  },
  {
    id: 'prod-harmonic-drive',
    sku: 'VP-HRM-120',
    slug: 'zero-backlash-harmonic-gear-ring',
    name: 'Zero-Backlash Harmonic Gear Ring',
    category: 'Robotics',
    description:
      'Wire-EDM and hard-turned flexspline and circular spline pair delivering repeatable sub-arcminute positioning accuracy.',
    image: {
      src: '/images/products/robotics-harmonic-drive.svg',
      alt: 'Zero-Backlash Harmonic Gear Ring precision component',
    },
    applications: [
      '6-axis collaborative surgical & assembly arms',
      'Semiconductor wafer-handling stages',
      'Satellite optical gimbal drives',
    ],
    specifications: [
      { label: 'Material', value: '4340 / 300M' },
      { label: 'Hardness', value: '58–62 HRC' },
      { label: 'Backlash', value: '< 0.5 arcmin' },
      { label: 'Tolerance', value: '±0.002 mm' },
    ],
    industries: ['Robotics', 'Semiconductor', 'Medical'],
  },
  {
    id: 'prod-aerospace-actuator',
    sku: 'VP-ACT-TI6',
    slug: 'titanium-flight-actuator-frame',
    name: 'Titanium Flight Actuator Frame',
    category: 'Aerospace',
    description:
      'Topology-optimized Ti-6Al-4V structural housing engineered for primary flight-control electro-mechanical actuators.',
    image: {
      src: '/images/products/aerospace-actuator-frame.svg',
      alt: 'Titanium Flight Actuator Frame structural housing',
    },
    applications: [
      'Primary flight-surface actuation',
      'Landing gear retraction linkages',
      'UAV structural gimbal frames',
    ],
    specifications: [
      { label: 'Material', value: 'Ti-6Al-4V Gr. 5' },
      { label: 'Tolerance', value: '±0.003 mm' },
      { label: 'NDT', value: 'Fluorescent Penetrant' },
      { label: 'Standard', value: 'NADCAP / AS9100D' },
    ],
    industries: ['Aerospace', 'Aviation', 'Defense'],
  },
];
