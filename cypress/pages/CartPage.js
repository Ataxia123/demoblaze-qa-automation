class CartPage {
  visit() {
    cy.visit('/cart.html');
  }

  rows() {
    return cy.get('#tbodyid tr');
  }

  // Columnas de cada fila: imagen, título, precio, enlace para eliminar.
  rowFor(nombre) {
    return cy.contains('#tbodyid tr', nombre);
  }

  total() {
    return cy.get('#totalp').invoke('text').then(Number);
  }

  // Bootstrap enfoca el modal al terminar su animación de apertura. Escribir
  // antes de ese momento pierde teclas, así que se espera a que tenga el foco.
  placeOrder() {
    cy.contains('button', 'Place Order').click();
    cy.get('#orderModal').should('be.visible').and('have.focus');
  }
}

export default new CartPage();
