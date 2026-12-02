class HomePage {
  visit() {
    cy.intercept('GET', '**/entries').as('catalogo');
    cy.visit('/');
    cy.wait('@catalogo');
  }

  // Filtra por categoría y espera la respuesta antes de tocar la lista,
  // porque la página vuelve a dibujar las tarjetas al recibirla.
  selectCategory(categoria) {
    cy.intercept('POST', '**/bycat').as('porCategoria');
    cy.contains('#itemc', categoria).click();
    cy.wait('@porCategoria');
  }

  openProduct(nombre) {
    cy.intercept('POST', '**/view').as('detalle');
    cy.contains('#tbodyid .card-title a', nombre).click();
    cy.wait('@detalle');
  }

  goToCart() {
    cy.get('#cartur').click();
  }
}

export default new HomePage();
