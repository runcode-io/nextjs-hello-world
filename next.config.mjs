/** @type {import('next').NextConfig} */
const nextConfig = {
  // The workspace's web address, so hot reload works through it.
  allowedDevOrigins: ['*.ws.runcode.io'],
  // Don't write AGENTS.md into the project.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // Requests reach the app as http://localhost:3000, which Next.js must trust
    // before it runs a Server Action sent from the workspace's web address.
    serverActions: { allowedOrigins: ['localhost:3000'] },
  },
};

export default nextConfig;
