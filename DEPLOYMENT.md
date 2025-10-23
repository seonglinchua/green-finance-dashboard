# Deployment Guide

## GitHub Pages Setup

This project is configured to automatically deploy to GitHub Pages using GitHub Actions.

### How it works

1. **Automatic Deployment**: Every push to the `main` branch triggers the deployment workflow
2. **Build Process**: The workflow installs dependencies, builds the React app, and deploys to GitHub Pages
3. **URL**: The site will be available at `https://seonglinchua.github.io/green-finance-dashboard`

### Repository Configuration Required

To enable GitHub Pages, you need to configure the repository settings:

1. Go to your repository on GitHub
2. Navigate to **Settings** > **Pages**
3. Under "Build and deployment":
   - **Source**: Select "GitHub Actions"
4. Save the settings

### Manual Deployment

You can also trigger a deployment manually:

1. Go to the **Actions** tab in your repository
2. Select the "Deploy to GitHub Pages" workflow
3. Click "Run workflow" and select the branch

### First Deployment

After pushing these changes and configuring the repository settings:
1. The workflow will run automatically on the next push to `main`
2. Check the **Actions** tab to monitor the deployment progress
3. Once complete, your site will be live at the URL above

### Local Development

To test the build locally before deploying:

```bash
npm install
npm run build
```

The build output will be in the `build/` directory.
