import {
  Box,
  Compass,
  Cpu,
  Factory,
  FlaskConical,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from 'lucide-react';

export interface ProcessStepItem {
  stepNumber: string;
  title: string;
  tagline: string;
  description: string;
  deliverable: string;
  sla: string;
  icon: LucideIcon;
}

export const manufacturingProcessSteps: readonly ProcessStepItem[] = [
  {
    stepNumber: '01',
    title: 'Research',
    tagline: 'Metallurgical & Feasibility Benchmarking',
    description:
      'We evaluate alloy machinability, thermal expansion profiles, and regulatory requirements against your target operating environment.',
    deliverable: 'Material & Risk Matrix',
    sla: 'Day 1',
    icon: FlaskConical,
  },
  {
    stepNumber: '02',
    title: 'Engineering',
    tagline: 'DFM Analysis & Fixture Architecture',
    description:
      'Senior manufacturing engineers optimize wall thicknesses, datum schemes, and workholding rigidity to eliminate chatter and distortion.',
    deliverable: '24h DFM Sign-Off',
    sla: 'Day 1–2',
    icon: Cpu,
  },
  {
    stepNumber: '03',
    title: 'Design',
    tagline: 'Digital Twin & 5-Axis CAM Toolpaths',
    description:
      'Every toolpath is simulated in a kinematics digital twin to validate collision clearance, surface finish, and cycle-time efficiency.',
    deliverable: 'Verified NC Program',
    sla: 'Day 3',
    icon: Compass,
  },
  {
    stepNumber: '04',
    title: 'Manufacturing',
    tagline: 'Autonomous Lights-Out Production',
    description:
      'Robotic palletized 5-axis CNC cells execute continuous unmanned machining with real-time spindle-load and tool-wear compensation.',
    deliverable: 'First-Article Lot',
    sla: 'Day 4–10',
    icon: Factory,
  },
  {
    stepNumber: '05',
    title: 'Quality Testing',
    tagline: 'Automated CMM & Non-Destructive Metrology',
    description:
      'Temperature-stabilized Zeiss CMM probing, optical profilometry, and helium leak testing verify ±0.002 mm conformance.',
    deliverable: 'AS9102 FAIR Report',
    sla: 'Day 11',
    icon: ShieldCheck,
  },
  {
    stepNumber: '06',
    title: 'Packaging',
    tagline: 'Cleanroom VCI & Shock-Monitored Crating',
    description:
      'Precision components are ultrasonically cleaned, laser-serialized, vacuum-sealed in VCI barrier film, and cushioned in custom foam.',
    deliverable: 'Serialized Lot Pack',
    sla: 'Day 12',
    icon: Box,
  },
  {
    stepNumber: '07',
    title: 'Delivery',
    tagline: 'Global Bonded Logistics & JIT Dispatch',
    description:
      'Synchronized air and sea freight with full customs documentation and live ERP tracking straight to your assembly line.',
    deliverable: 'Global Door-to-Dock',
    sla: 'On Schedule',
    icon: Truck,
  },
];
