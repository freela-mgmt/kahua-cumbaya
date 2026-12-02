import type { NextConfig } from 'next';
import config from './config/default.json';
const nextConfig: NextConfig = { output: 'export', experimental: { cpus: 1, webpackBuildWorker: false }, trailingSlash: true, basePath: config.basePath, images: { unoptimized: true }, transpilePackages: ['@editorial/core','@editorial/design-system'], typescript: { tsconfigPath: 'tsconfig.json' } };
export default nextConfig;
