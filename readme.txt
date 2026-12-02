PRUEBAS AUTOMATIZADAS SOBRE DEMOBLAZE (E2E + APIS)
==================================================

Este proyecto resuelve los dos ejercicios con una sola herramienta, Cypress:

  - Automatización E2E (opción 1): flujo de compra en https://www.demoblaze.com/
  - APIs (opción 1): servicios de signup y login en https://api.demoblaze.com


1. REQUISITOS
-------------
  - Node.js 22 o 24 (Cypress 16 no admite versiones anteriores). Incluye npm.
  - Google Chrome instalado (las pruebas se ejecutan en Chrome).
  - Conexión a internet: las pruebas corren contra el sitio público.


2. INSTALACIÓN
--------------
  Abrir una terminal en la carpeta del proyecto y ejecutar:

      npm ci

  La primera vez descarga también el binario de Cypress; puede tardar unos minutos.


3. EJECUCIÓN
------------
  Todo (primero APIs, luego E2E):

      npm test

  Solo el ejercicio de APIs:

      npm run test:api

  Solo el ejercicio E2E:

      npm run test:e2e

  Modo interactivo, para ver las pruebas paso a paso en el navegador:

      npm run cy:open

  Para usar otro navegador se agrega la opción al final, por ejemplo:

      npm run test:e2e -- --browser edge


4. RESULTADOS Y REPORTES
------------------------
  Cada ejecución regenera su carpeta de reportes:

      reports/api/index.html             Reporte HTML de APIs. Cada caso muestra la
                                         entrada enviada y la salida recibida.
      reports/api/evidencias-api.json    Las mismas entradas y salidas en JSON.

      reports/e2e/index.html             Reporte HTML del flujo de compra.
      reports/e2e/screenshots/           Capturas del carrito, el formulario y la
                                         confirmación de compra.
      reports/e2e/videos/                Video de la ejecución completa.

  Los reportes incluidos en esta entrega corresponden a la última ejecución realizada.
  Si una prueba falla, el reporte HTML adjunta la captura del momento del fallo.


5. QUÉ SE PRUEBA
----------------
  E2E - cypress/e2e/ui/flujo-compra.cy.js
      1. Agrega dos productos al carrito (un teléfono y una laptop).
      2. Visualiza el carrito: los dos productos, sus precios y el total.
      3. Completa el formulario de compra.
      4. Finaliza la compra: valida la confirmación (id, monto, tarjeta, nombre)
         y que el carrito queda vacío.
      Adicional: el formulario no permite comprar sin nombre ni tarjeta.

  APIs - cypress/e2e/api/signup-login.cy.js
      1. Signup: crear un nuevo usuario.
      2. Signup: intentar crear un usuario ya existente.
      3. Login: usuario y password correctos.
      4. Login: usuario y password incorrectos.
      Adicional: login con un usuario que no existe.


6. ESTRUCTURA DEL PROYECTO
--------------------------
  cypress.config.js           Configuración: URL base, reportes, video y capturas.
  cypress/e2e/ui/             Prueba E2E del flujo de compra.
  cypress/e2e/api/            Pruebas de los servicios REST.
  cypress/pages/              Page Objects (Home, Producto, Carrito, Formulario).
  cypress/fixtures/           Datos de prueba: productos y datos del comprador.
  cypress/support/            Carga del reporteador y ajustes globales.
  reports/                    Reportes y evidencias de la ejecución.
  readme.txt                  Este archivo.
  conclusiones.txt            Hallazgos y conclusiones.


7. NOTAS
--------
  - Los datos de prueba se cambian en cypress/fixtures/compra.json sin tocar el código.
  - Las pruebas de API crean usuarios nuevos en cada ejecución (nombre con marca de
    tiempo), porque el servicio no ofrece una forma de eliminarlos.
  - Los cuatro pasos del flujo E2E comparten la misma sesión del navegador y dependen
    del anterior: si uno falla, los siguientes también fallarán.
