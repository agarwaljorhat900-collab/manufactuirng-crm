export type GalleryCategory =
  | 'All'
  | 'CNC Machining'
  | 'Robotic Cells'
  | 'Engineering & Design'
  | 'Metrology Lab'
  | 'Cleanroom & Logistics';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  facilityCode: string;
  caption: string;
  image: {
    src: string;
    alt: string;
  };
  aspect: 'portrait' | 'landscape' | 'square';
}

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  'All',
  'CNC Machining',
  'Robotic Cells',
  'Engineering & Design',
  'Metrology Lab',
  'Cleanroom & Logistics',
];

export const factoryGalleryItems: readonly GalleryItem[] = [
  {
    id: 'gal-cnc-bay-01',
    title: 'Autonomous Robotic CNC Line',
    category: 'Robotic Cells',
    facilityCode: 'BAY-01',
    caption:
      'Synchronized white-room robotic arms tending simultaneous 5-axis CNC machining centers 24/7.',
    image: {
      src: '/images/scenes/scene-1-automated-factory.jpg',
      alt: 'Autonomous robotic arms operating along a bright CNC production line',
    },
    aspect: 'landscape',
  },
  {
    id: 'gal-quality-02',
    title: 'Precision Quality Inspection',
    category: 'Metrology Lab',
    facilityCode: 'LAB-02',
    caption:
      'Certified metrology engineers verifying ±0.002 mm component tolerances on the production floor.',
    image: {
      src: '/images/scenes/scene-2-engineers-quality.jpg',
      alt: 'Engineers inspecting precision-machined stainless steel parts with digital calipers',
    },
    aspect: 'landscape',
  },
  {
    id: 'gal-blueprint-03',
    title: 'Digital Twin & CAD Engineering',
    category: 'Engineering & Design',
    facilityCode: 'ENG-03',
    caption:
      'Senior manufacturing engineers reviewing 3D factory layouts and digital twin toolpaths.',
    image: {
      src: '/images/scenes/scene-3-digital-blueprint.jpg',
      alt: 'Industrial engineer presenting a 3D factory CAD layout and digital blueprint',
    },
    aspect: 'landscape',
  },
  {
    id: 'gal-campus-04',
    title: 'Solar-Powered Global Campus',
    category: 'CNC Machining',
    facilityCode: 'CAMPUS-04',
    caption:
      'Climate-controlled 180,000 sq. ft. manufacturing campus powered by rooftop solar microgrids.',
    image: {
      src: '/images/scenes/scene-4-advanced-facility.jpg',
      alt: 'Modern white-steel manufacturing facility with rooftop solar panels',
    },
    aspect: 'landscape',
  },
  {
    id: 'gal-warehouse-05',
    title: 'Cleanroom Packaging & AGV Logistics',
    category: 'Cleanroom & Logistics',
    facilityCode: 'ZONE-05',
    caption:
      'Automated guided vehicles (AGVs) and VCI cleanroom packaging ready for global air and sea dispatch.',
    image: {
      src: '/images/scenes/warehouse-packaging.jpg',
      alt: 'Cleanroom automated packaging and AGV logistics warehouse',
    },
    aspect: 'landscape',
  },
  {
    id: 'gal-metrology-06',
    title: 'CMM Spindle Calibration Lab',
    category: 'Metrology Lab',
    facilityCode: 'LAB-06',
    caption:
      '24,000 RPM spindle runout and coordinate metrology verification in a climate-controlled bay.',
    image: {
      src: '/images/scenes/scene-2-engineers-quality.jpg',
      alt: 'Metrology engineers calibrating precision-machined CNC hardware',
    },
    aspect: 'landscape',
  },
];
