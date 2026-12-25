export const threeConfig = {
  dpr: [1, 2] as [number, number],
  camera: {
    fov: 42,
    near: 0.1,
    far: 100,
    position: [1.6, 1.4, 5.4] as [number, number, number],
  },
  gl: {
    antialias: true,
    powerPreference: 'high-performance' as const,
    alpha: true,
  },
} as const;
