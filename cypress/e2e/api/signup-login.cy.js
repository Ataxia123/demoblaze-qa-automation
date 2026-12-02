const API_URL = 'https://api.demoblaze.com';
const PASSWORD = 'Clave.Segura.123';

const evidencias = [];

// Usuario único por ejecución: la API es pública y no permite borrar usuarios.
const nuevoUsuario = (prefijo) =>
  `${prefijo}_${Date.now()}_${Cypress._.random(1000, 9999)}`;

// La web envía la contraseña codificada en Base64; las pruebas hacen lo mismo.
const credenciales = (username, password = PASSWORD) => ({
  username,
  password: btoa(password),
});

// Envía el POST y deja registradas la entrada y la salida del caso,
// tanto en el reporte HTML como en reports/<suite>/evidencias-api.json.
const post = (caso, servicio, body) =>
  cy
    .request({ method: 'POST', url: `${API_URL}/${servicio}`, body, failOnStatusCode: false })
    .then((respuesta) => {
      const evidencia = {
        caso,
        entrada: { metodo: 'POST', url: `${API_URL}/${servicio}`, body },
        salida: {
          status: respuesta.status,
          contentType: respuesta.headers['content-type'],
          body: respuesta.body,
          duracionMs: respuesta.duration,
        },
      };
      evidencias.push(evidencia);
      cy.addTestContext({ title: 'Entrada', value: evidencia.entrada });
      cy.addTestContext({ title: 'Salida', value: evidencia.salida });
      return cy.wrap(respuesta, { log: false });
    });

describe('API Demoblaze', () => {
  after(() => {
    const { reportDir } = Cypress.config('reporterOptions');
    cy.writeFile(`${reportDir}/evidencias-api.json`, evidencias);
  });

  describe('Signup - POST /signup', () => {
    it('Crea un nuevo usuario', () => {
      const caso = 'Signup: crear un nuevo usuario';

      post(caso, 'signup', credenciales(nuevoUsuario('qa_nuevo'))).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
        expect(respuesta.body, 'cuerpo vacío = alta correcta').to.eq('');
      });
    });

    it('Rechaza la creación de un usuario ya existente', () => {
      const caso = 'Signup: crear un usuario ya existente';
      const usuario = credenciales(nuevoUsuario('qa_duplicado'));

      post(`${caso} (precondición: alta inicial)`, 'signup', usuario)
        .its('body')
        .should('eq', '');

      post(caso, 'signup', usuario).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
        expect(respuesta.body).to.deep.eq({ errorMessage: 'This user already exist.' });
      });
    });
  });

  describe('Login - POST /login', () => {
    const username = nuevoUsuario('qa_login');

    before(() => {
      post('Login (precondición: alta del usuario)', 'signup', credenciales(username))
        .its('body')
        .should('eq', '');
    });

    it('Devuelve un token con usuario y password correctos', () => {
      const caso = 'Login: usuario y password correctos';

      post(caso, 'login', credenciales(username)).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
        expect(respuesta.body).to.match(/^Auth_token: [A-Za-z0-9+/=]+$/);
      });
    });

    it('Rechaza un password incorrecto', () => {
      const caso = 'Login: usuario correcto y password incorrecto';

      post(caso, 'login', credenciales(username, 'password-equivocado')).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
        expect(respuesta.body).to.deep.eq({ errorMessage: 'Wrong password.' });
      });
    });

    it('Rechaza un usuario que no existe', () => {
      const caso = 'Login: usuario inexistente';

      post(caso, 'login', credenciales(nuevoUsuario('qa_inexistente'))).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
        expect(respuesta.body).to.deep.eq({ errorMessage: 'User does not exist.' });
      });
    });
  });
});
