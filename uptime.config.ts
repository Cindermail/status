// What status.cindermail.xyz checks. This repo is public: never put tokens or
// webhook URLs in this file.
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: 'Cindermail Status',
  logo: 'https://assets.cindermail.xyz/icon-tp.png',
  favicon: 'https://assets.cindermail.xyz/icon-tp.png',
  links: [
    { link: 'https://cindermail.xyz', label: 'cindermail.xyz' },
    { link: 'https://cindermail.xyz/docs', label: 'Docs' },
    { link: 'https://github.com/Cindermail/cindermail', label: 'Source' },
  ],
  customFooter:
    '<p style="text-align:center;font-size:12px;margin-top:14px;color:#6f5c4e">Monitoring by <a style="color:#a99383" href="https://github.com/lyc8503/UptimeFlare" target="_blank" rel="noopener">UptimeFlare</a></p>',
}

const workerConfig: WorkerConfig = {
  // Custom domains rather than workers.dev: a Worker can't fetch another
  // Worker on the same account through workers.dev.
  monitors: [
    {
      id: 'bot',
      name: 'Bot and delivery',
      method: 'GET',
      target: 'https://view.cindermail.xyz/health',
      tooltip: 'Database and Discord delivery',
      expectedCodes: [200],
      timeout: 15000,
    },
    {
      id: 'webview',
      name: 'Email view links',
      method: 'GET',
      target: 'https://view.cindermail.xyz/v/AAAAAAAAAAAAAAAAAAAAAA',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'website',
      name: 'Website',
      method: 'GET',
      target: 'https://cindermail.xyz',
      statusPageLink: 'https://cindermail.xyz',
      expectedCodes: [200],
      timeout: 10000,
    },
  ],
}

const maintenances: MaintenanceConfig[] = []

export { maintenances, pageConfig, workerConfig }
