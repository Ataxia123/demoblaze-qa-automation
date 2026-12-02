# Demoblaze — pruebas automatizadas E2E y de APIs

Pruebas con [Cypress](https://www.cypress.io/) sobre <https://www.demoblaze.com/>:

| Ejercicio | Qué cubre | Spec |
|-----------|-----------|------|
| Automatización E2E | Flujo de compra: agregar dos productos, ver el carrito, completar el formulario y finalizar la compra | `cypress/e2e/ui/flujo-compra.cy.js` |
| APIs | Signup y login: usuario nuevo, usuario existente, credenciales correctas e incorrectas | `cypress/e2e/api/signup-login.cy.js` |

## Ejecución rápida

Requiere Node.js 22 o 24 y Google Chrome.

```bash
npm ci
npm test            # APIs + E2E
npm run test:api    # solo APIs
npm run test:e2e    # solo E2E
```

## Documentos de la entrega

- [`readme.txt`](readme.txt) — instrucciones paso a paso de instalación y ejecución.
- [`conclusiones.txt`](conclusiones.txt) — hallazgos y conclusiones de ambos ejercicios.
- [`reports/`](reports) — reportes HTML, capturas, video y evidencias de la última ejecución.
