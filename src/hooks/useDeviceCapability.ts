import { useReducedMotion } from 'framer-motion';
import { useMediaQuery } from './useMediaQuery';

export interface DeviceCapability {
  isMobile: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  dpr: [number, number];
}

export function useDeviceCapability(): DeviceCapability {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const prefersReducedMotion = Boolean(useReducedMotion());
  const hardwareConcurrency =
    typeof navigator !== 'undefined' && typeof navigator.hardwareConcurrency === 'number'
      ? navigator.hardwareConcurrency
      : 8;

  const isLowPower = isMobile || hardwareConcurrency <= 4;
  const dpr: [number, number] = isLowPower ? [1, 1.5] : [1, 2];

  return {
    isMobile,
    isLowPower,
    prefersReducedMotion,
    dpr,
  };
}
