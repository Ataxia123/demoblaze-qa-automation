const { defineConfig } = require('cypress');

// Cada script de npm deja su reporte en su propia carpeta:
//   npm run test:e2e -> reports/e2e      npm run test:api -> reports/api
// Una ejecución directa con `npx cypress run` escribe en reports/general.
const suite =
  { 'test:e2e': 'e2e', 'test:api': 'api' }[process.env.npm_lifecycle_event] || 'general';
const reportDir = `reports/${suite}`;

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir,
    reportPageTitle: `Demoblaze - Reporte ${suite.toUpperCase()}`,
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  // El video solo aporta evidencia en la suite de interfaz.
  video: suite !== 'api',
  videosFolder: `${reportDir}/videos`,
  screenshotsFolder: `${reportDir}/screenshots`,
  viewportWidth: 1366,
  viewportHeight: 768,
  defaultCommandTimeout: 10000,
  e2e: {
    baseUrl: 'https://www.demoblaze.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
  },
});
