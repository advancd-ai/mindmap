/**
 * Product version metadata for About and diagnostics.
 * Source of truth: root package.json (injected at Vite build).
 * Docker/K8s may override via runtime-config.js.
 */

declare global {
  interface Window {
    __RUNTIME_CONFIG__?: {
      VITE_API_URL?: string;
      VITE_ADSENSE_ENABLED?: string;
      VITE_APP_VERSION?: string;
      VITE_GIT_SHA?: string;
      VITE_BUILD_TIME?: string;
    };
  }
}

export type ProductVersionInfo = {
  version: string;
  gitSha: string;
  buildTime: string;
};

function firstNonEmpty(...values: Array<string | undefined>): string {
  for (const value of values) {
    if (value !== undefined && value !== '') {
      return value;
    }
  }
  return '';
}

export function getProductVersionInfo(): ProductVersionInfo {
  const rt = typeof window !== 'undefined' ? window.__RUNTIME_CONFIG__ : undefined;
  return {
    version: firstNonEmpty(rt?.VITE_APP_VERSION, __APP_VERSION__, '0.0.0'),
    gitSha: firstNonEmpty(rt?.VITE_GIT_SHA, __GIT_SHA__),
    buildTime: firstNonEmpty(rt?.VITE_BUILD_TIME, __BUILD_TIME__),
  };
}
