import gsap from 'gsap';

let isInitialized = false;

export function getGsap(): typeof gsap {
  if (!isInitialized) {
    gsap.config({
      nullTargetWarn: false,
    });
    isInitialized = true;
  }

  return gsap;
}
