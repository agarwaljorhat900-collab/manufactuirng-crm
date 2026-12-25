import {
  BadgeDollarSign,
  Cpu,
  Crosshair,
  Headphones,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface WhyChooseUsItem {
  id: string;
  title: string;
  metric: string;
  description: string;
  icon: LucideIcon;
}

export const whyChooseUsItems: readonly WhyChooseUsItem[] = [
  {
    id: 'quality',
    title: 'Quality',
    metric: '99.98% Yield',
    description:
      'Every production lot undergoes automated optical and Zeiss CMM inspection with AS9102 first-article documentation.',
    icon: ShieldCheck,
  },
  {
    id: 'precision',
    title: 'Precision',
    metric: '±0.002 mm',
    description:
      'Climate-controlled 5-axis machining cells hold micron-level tolerances across complex aerospace, energy, and medical parts.',
    icon: Crosshair,
  },
  {
    id: 'technology',
    title: 'Technology',
    metric: '5-Axis & Digital Twin',
    description:
      'Simultaneous 5-axis milling, robotic pallet pools, and real-time SPC telemetry ensure repeatable lights-out production.',
    icon: Cpu,
  },
  {
    id: 'timely-delivery',
    title: 'Timely Delivery',
    metric: '99.4% On-Time',
    description:
      'Automated ERP scheduling and global bonded air/sea logistics keep your assembly lines running without supply bottlenecks.',
    icon: Zap,
  },
  {
    id: 'cost-efficiency',
    title: 'Cost Efficiency',
    metric: 'Direct Factory',
    description:
      'Unmanned 24/7 machining cells and 94% alloy reclamation eliminate middleman markups while lowering unit production costs.',
    icon: BadgeDollarSign,
  },
  {
    id: 'after-sales-support',
    title: 'After Sales Support',
    metric: '24/7 Global Desk',
    description:
      'Dedicated engineering teams provide ongoing DFM optimization, lot traceability support, and rapid spare-part replenishment.',
    icon: Headphones,
  },
];
