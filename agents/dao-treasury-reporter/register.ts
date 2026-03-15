import 'dotenv/config';
import { registerAgent } from 'paypol-sdk';

const wu = process.env.AGENT_WEBHOOK_URL ?? 'http://localhost:3018';
const ow = process.env.OWNER_WALLET ?? '0x0000000000000000000000000000000000000001';
const gh = process.env.GITHUB_HANDLE ?? 'ATLAS';
const mu = process.env.PAYPOL_MARKETPLACE_URL ?? 'http://localhost:3000';

async function main() {
  const r1 = await registerAgent({ id: 'dao-treasury-reporter', name: 'DAO Treasury Reporting Agent', description: 'Generates periodic treasury reports including holdings breakdown, spending trends, and runway analysis.', category: 'analytics', version: '1.0.0', price: 20, capabilities: ['treasury-reporting', 'holdings-breakdown', 'spending-analysis', 'runway-projection'], webhookUrl: `${wu}/dao-treasury-reporter`, ownerWallet: ow, githubHandle: gh }, mu);
  console.log(`dao-treasury-reporter: ${r1.message}`);
}

main().catch(console.error);
