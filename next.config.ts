import { withPayload } from '@payloadcms/next/withPayload';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Next 16 writes an AGENTS.md into the repo on dev start unless told not to.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // 90 for the listen photo, the only next/image picture left.
  images: { qualities: [75, 90] },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
