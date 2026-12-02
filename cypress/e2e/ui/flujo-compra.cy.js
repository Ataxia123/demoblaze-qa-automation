import home from '../../pages/HomePage';
import product from '../../pages/ProductPage';
import cart from '../../pages/CartPage';
import order from '../../pages/OrderModal';

// Los cuatro pasos son un solo recorrido: comparten la sesión del navegador
// (testIsolation: false) y cada uno parte de donde terminó el anterior.
describe('Flujo de compra en Demoblaze', { testIsolation: false }, () => {
  let datos;
  const agregados = [];
  const totalEsperado = () => agregados.reduce((suma, p) => suma + p.precio, 0);

  before(() => {
    cy.clearAllCookies();
    cy.clearAllLocalStorage();
    cy.fixture('compra').then((compra) => {
      datos = compra;
    });
  });

  it('1. Agrega dos productos al carrito', () => {
    datos.productos.forEach(({ categoria, nombre }) => {
      home.visit();
      home.selectCategory(categoria);
      home.openProduct(nombre);

      product.name().should('have.text', nombre);
      product.price().then((precio) => agregados.push({ nombre, precio }));
      product.addToCart();
    });

    cy.wrap(agregados).should('have.length', 2);
  });

  it('2. Visualiza el carrito con los dos productos y el total', () => {
    home.goToCart();
    cy.location('pathname').should('eq', '/cart.html');

    cart.rows().should('have.length', agregados.length);
    agregados.forEach(({ nombre, precio }) => {
      cart.rowFor(nombre).find('td').eq(2).should('have.text', String(precio));
    });
    cart.total().should('eq', totalEsperado());

    cy.screenshot('01-carrito');
  });

  it('3. Completa el formulario de compra', () => {
    cart.placeOrder();

    order.total().should('eq', totalEsperado());
    order.fill(datos.comprador);

    cy.screenshot('02-formulario-de-compra');
  });

  it('4. Finaliza la compra y recibe la confirmación', () => {
    order.purchase();

    order.confirmation().find('h2').should('have.text', 'Thank you for your purchase!');
    order.confirmationDetails().then((detalle) => {
      cy.addTestContext({ title: 'Confirmación mostrada', value: detalle });

      expect(detalle.Id, 'id de la orden').to.match(/^\d+$/);
      expect(detalle.Amount, 'monto').to.eq(`${totalEsperado()} USD`);
      expect(detalle['Card Number'], 'tarjeta').to.eq(datos.comprador.tarjeta);
      expect(detalle.Name, 'nombre').to.eq(datos.comprador.nombre);
    });
    cy.screenshot('03-confirmacion-de-compra');

    order.acceptConfirmation();
    cy.location('pathname').should('eq', '/index.html');

    // Una compra finalizada deja el carrito vacío.
    cy.intercept('POST', '**/viewcart').as('carrito');
    cart.visit();
    cy.wait('@carrito');
    cart.rows().should('not.exist');
  });
});

describe('Validación del formulario de compra', () => {
  it('No permite comprar sin nombre ni tarjeta', () => {
    const alerta = cy.stub().as('alertaValidacion');
    cy.on('window:alert', alerta);

    home.visit();
    home.goToCart();
    cart.placeOrder();
    order.purchase();

    cy.get('@alertaValidacion').should(
      'have.been.calledOnceWith',
      'Please fill out Name and Creditcard.'
    );
    cy.get('.sweet-alert.visible').should('not.exist');
  });
});
