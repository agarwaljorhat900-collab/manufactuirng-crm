import {
  Building2,
  Car,
  Factory,
  Flame,
  FlaskConical,
  HeartPulse,
  Layers,
  Mountain,
  TrainFront,
  Wheat,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
}

export const industriesList: readonly IndustryItem[] = [
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    description:
      'High-pressure wellhead manifolds, blowout preventer stems, and sour-service valve bodies.',
    icon: Flame,
  },
  {
    id: 'automobile',
    name: 'Automobile',
    description:
      'EV stator housings, precision transmission shafts, and lightweight structural brackets.',
    icon: Car,
  },
  {
    id: 'construction',
    name: 'Construction',
    description:
      'Heavy-duty hydraulic cylinder rods, earthmoving pivot pins, and structural couplings.',
    icon: Building2,
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    description:
      'Seismic bridge bearings, tunnel-boring cutter housings, and high-load anchor assemblies.',
    icon: Layers,
  },
  {
    id: 'power',
    name: 'Power',
    description:
      'Steam and gas turbine blades, generator rotor hubs, and switchgear busbar hardware.',
    icon: Zap,
  },
  {
    id: 'mining',
    name: 'Mining',
    description:
      'Abrasion-resistant crusher sleeves, planetary gear carriers, and slurry pump impellers.',
    icon: Mountain,
  },
  {
    id: 'railway',
    name: 'Railway',
    description:
      'Bogie suspension housings, traction motor end-bells, and high-speed braking calipers.',
    icon: TrainFront,
  },
  {
    id: 'chemical',
    name: 'Chemical',
    description:
      'Corrosion-proof Hastelloy reactor agitators, metering pump heads, and seal housings.',
    icon: FlaskConical,
  },
  {
    id: 'food',
    name: 'Food',
    description:
      'Sanitary 316L stainless steel rotary fillers, aseptic valves, and hygienic conveyor drives.',
    icon: Factory,
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    description:
      'Precision-hardened PTO gearbox shafts, hydraulic splitter blocks, and harvester hubs.',
    icon: Wheat,
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description:
      'ISO 13485 surgical robot linkages, MRI cryogenic housings, and titanium implant fixtures.',
    icon: HeartPulse,
  },
  {
    id: 'renewable-energy',
    name: 'Renewable Energy',
    description:
      'Offshore wind pitch-drive rings, hydrogen electrolyzer plates, and solar tracker actuators.',
    icon: Wind,
  },
];
