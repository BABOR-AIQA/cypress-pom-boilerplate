import DashboardPage from '../../pages/DashboardPage';

describe('Dashboard - smoke', () => {
  it('loads dashboard header', () => {
    cy.visit('/dashboard');
    DashboardPage.assertLoaded();
  });
});
