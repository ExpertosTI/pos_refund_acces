=====================================
Control de Reembolsos POS
=====================================

.. |badge1| image:: https://img.shields.io/badge/licence-LGPL--3-blue.svg
    :target: http://www.gnu.org/licenses/lgpl-3.0-standalone.html
    :alt: License: LGPL-3

|badge1|

Este módulo restringe los reembolsos en POS, permitiendo acceso solo a miembros autorizados del grupo o mediante código de autorización.

**Características principales:**

* Control de acceso por grupo de usuarios
* Código de autorización alternativo para usuarios sin permisos
* Interfaz en español
* Compatible con Odoo 18.0

Instalación
============

Para instalar este módulo, necesitas:

#. Descargar el módulo en tu directorio de addons
#. Actualizar la lista de aplicaciones
#. Instalar el módulo desde Apps

Configuración
=============

Después de la instalación:

#. Ve a **Punto de venta → Configuración → Punto de venta**
#. Selecciona la configuración POS deseada
#. En la sección **Control de reembolsos**, establece un código de autorización
#. Asigna usuarios al grupo **Gestionar reembolsos** si requieren acceso directo

Uso
===

* Los usuarios con el grupo **Gestionar reembolsos** pueden procesar reembolsos directamente
* Los usuarios sin el grupo verán un modal solicitando el código de autorización
* Si no hay código configurado, se mostrará un mensaje de error

Créditos
========

Autores
~~~~~~~

* renace.tech

Contribuidores
~~~~~~~~~~~~~~

* Adderly Marte <adderly@renace.tech>

Mantenedores
~~~~~~~~~~~~

Este módulo es mantenido por renace.tech.

.. image:: https://renace.tech/logo.png
   :alt: renace.tech
   :target: https://renace.tech

renace.tech es una empresa especializada en soluciones Odoo.
