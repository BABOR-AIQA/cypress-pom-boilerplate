import { defineConfig } from 'cypress';
import mochawesome from 'cypress-mochawesome-reporter/plugin.js';
import fs from 'fs';
import path from 'path';

function loadEnvConfig(envName) {
  const p = path.resolve('config', `${envName}.env.json`);
  if (fs.existsSync(p)) {
    const json = JSON.parse(fs.readFileSync(p, 'utf8'));
    return json;
  }
  return {};
}

export default defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    setupNodeEvents(on, config) {
      mochawesome(on);
      const envName = process.env.APP_ENV || 'dev';
      const cfg = loadEnvConfig(envName);
      // merge config overrides (baseUrl/env)
      if (cfg.baseUrl) config.baseUrl = cfg.baseUrl;
      if (cfg.env) config.env = { ...(config.env || {}), ...cfg.env };
      return config;
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
  },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'reports/mochawesome',
    charts: true,
    reportPageTitle: 'Cypress POM Report',
    embeddedScreenshots: true,
    inlineAssets: true
  },
  video: true,
  screenshotsFolder: 'reports/screenshots',
  videosFolder: 'reports/videos'
});
