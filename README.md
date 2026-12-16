# Cypress POM Boilerplate

A ready-to-run Cypress Page Object Model (POM) starter.

## ✅ Prerequisites
- Node.js 18+

## 🚀 Setup
```bash
npm install
# optional: set base url
export BASE_URL="http://localhost:3000"
# optional: choose config (dev|staging|prod)
export APP_ENV=dev
```

## ▶️ Run
```bash
# open interactive runner
npm run cypress:open

# headless run with report
npm run cypress:run
```

Reports will be generated under `reports/mochawesome/` with videos & screenshots in `reports/`.

## 📁 Structure (POM)
- `cypress/pages/` — Page Objects
- `cypress/e2e/` — Specs grouped by feature
- `cypress/fixtures/` — Test data
- `cypress/support/` — Commands & bootstrap
- `config/*.env.json` — Environment-specific overrides

## Author

[BABOR-AIQA](https://github.com/BABOR-AIQA)
