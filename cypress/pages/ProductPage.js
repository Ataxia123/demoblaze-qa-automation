class ProductPage {
  name() {
    return cy.get('#tbodyid h2.name');
  }

  // El precio se muestra como "$360 *includes tax"; devuelve solo el número.
  price() {
    return cy
      .get('#tbodyid h3.price-container')
      .invoke('text')
      .then((texto) => Number(texto.match(/\d+/)[0]));
  }

  // La página confirma el alta con un alert nativo del navegador.
  addToCart() {
    const alerta = cy.stub().as('alertaProducto');
    cy.once('window:alert', alerta);
    cy.intercept('POST', '**/addtocart').as('agregar');

    cy.contains('#tbodyid a.btn', 'Add to cart').click();

    cy.wait('@agregar').its('response.statusCode').should('eq', 200);
    cy.get('@alertaProducto').should('have.been.calledOnceWith', 'Product added');
  }
}

export default new ProductPage();
