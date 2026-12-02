const CAMPOS = {
  nombre: '#name',
  pais: '#country',
  ciudad: '#city',
  tarjeta: '#card',
  mes: '#month',
  anio: '#year',
};

class OrderModal {
  fill(comprador) {
    Object.entries(CAMPOS).forEach(([campo, selector]) => {
      cy.get(selector).clear().type(comprador[campo]).should('have.value', comprador[campo]);
    });
  }

  total() {
    return cy
      .get('#totalm')
      .invoke('text')
      .then((texto) => Number(texto.match(/\d+/)[0]));
  }

  purchase() {
    cy.contains('#orderModal button', 'Purchase').click();
  }

  confirmation() {
    return cy.get('.sweet-alert.visible');
  }

  // El detalle llega como líneas "Clave: valor"; lo devuelve como objeto.
  confirmationDetails() {
    return this.confirmation()
      .find('p.lead')
      .invoke('prop', 'innerText')
      .then((texto) =>
        Object.fromEntries(
          texto
            .split('\n')
            .filter((linea) => linea.includes(':'))
            .map((linea) => linea.split(':').map((parte) => parte.trim()))
        )
      );
  }

  acceptConfirmation() {
    this.confirmation().find('button.confirm').click();
  }
}

export default new OrderModal();
