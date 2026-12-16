import './commands';

// global hooks
before(() => {
  cy.log('🔧 Test run starting...');
});

after(() => {
  cy.log('✅ Test run finished.');
});
