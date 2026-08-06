# Cloudflare Pages Deployment Guide

This guide outlines the steps to deploy a Vite/React (or similar static site) project to Cloudflare Pages using Wrangler.

## Prerequisites

- A Cloudflare account.
- Node.js and npm installed.

## Setup Instructions

### 1. Install Wrangler

Install the Cloudflare Wrangler CLI as a development dependency in your project:

```bash
npm install --save-dev wrangler
```

### 2. Login to Cloudflare

Authenticate Wrangler with your Cloudflare account. This command will open a browser window to authorize:

```bash
npx wrangler login
```

### 3. Configure Wrangler

Create a `wrangler.jsonc` file in the root of your project to define your project settings and assets directory.

**File:** `wrangler.jsonc`

```jsonc
{
  "name": "your-project-name",
  "compatibility_date": "2024-09-23",
  "assets": {
    "directory": "./dist" // The output directory of your build (e.g., dist, build, out)
  },
  "observability": {
    "enabled": true
  }
}
```

*Note: Make sure to change `"directory"` if your build output folder is named differently (e.g., `build` instead of `dist`).*

### 4. Add Deploy Script

Update your `package.json` to include a deploy script. This ensures your project is built before deployment.

**File:** `package.json`

```json
{
  "scripts": {
    // ... other scripts
    "deploy": "npm run build && wrangler deploy"
  }
}
```

## Deploying

To deploy your application, simply run:

```bash
npm run deploy
```

On the first run, Wrangler might ask you to confirm the creation of the project in your Cloudflare account.
