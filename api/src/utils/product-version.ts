import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Product version for /health and ops.
 * Prefer APP_VERSION env; otherwise api/package.json (keep aligned with root package.json).
 */
export function getProductVersion(): string {
  if (process.env.APP_VERSION && process.env.APP_VERSION.trim() !== '') {
    return process.env.APP_VERSION.trim();
  }
  try {
    const pkgPath = path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      '..',
      '..',
      'package.json'
    );
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8')) as { version?: string };
    return pkg.version || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

export function getProductBuildMetadata(): {
  gitSha?: string;
  buildTime?: string;
} {
  const gitSha = process.env.GIT_SHA?.trim() || process.env.VITE_GIT_SHA?.trim();
  const buildTime = process.env.BUILD_TIME?.trim() || process.env.VITE_BUILD_TIME?.trim();
  return {
    ...(gitSha ? { gitSha } : {}),
    ...(buildTime ? { buildTime } : {}),
  };
}
