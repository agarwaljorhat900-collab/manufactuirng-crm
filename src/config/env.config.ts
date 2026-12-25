interface EnvConfig {
  appName: string;
  appUrl: string;
  appEnv: string;
  apiBaseUrl: string;
  contactEndpoint: string;
  gaMeasurementId: string;
  enable3DScene: boolean;
}

function getEnvString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value : fallback;
}

export const envConfig: EnvConfig = {
  appName: getEnvString(import.meta.env.VITE_APP_NAME, 'Vectra Precision'),
  appUrl: getEnvString(import.meta.env.VITE_APP_URL, 'https://manufacturing-industry-pro.vercel.app'),
  appEnv: getEnvString(import.meta.env.VITE_APP_ENV, import.meta.env.MODE),
  apiBaseUrl: getEnvString(import.meta.env.VITE_API_BASE_URL, '/api/v1'),
  contactEndpoint: getEnvString(import.meta.env.VITE_CONTACT_ENDPOINT, '/contact'),
  gaMeasurementId: getEnvString(import.meta.env.VITE_GA_MEASUREMENT_ID, ''),
  enable3DScene: import.meta.env.VITE_ENABLE_3D_SCENE !== 'false',
};
