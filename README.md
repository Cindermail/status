# status

The Cindermail status page, at status.cindermail.xyz. A copy of [UptimeFlare](https://github.com/lyc8503/UptimeFlare) (Apache-2.0, see LICENSE) with the Cindermail look and monitors.

- Monitors are in `uptime.config.ts`. This repo is public, so no tokens or webhook URLs in it.
- Pushing to `main` deploys, using the `CLOUDFLARE_API_TOKEN` repository secret.
- To take an upstream update, merge it by hand: `git fetch upstream && git merge upstream/main`.
