# 🍽️ La Mesa del Chef
> Menú digital con panel de administración en tiempo real

Ya disponible en (https://mesa-chef.pages.dev/menu)

## 📖 ¿Qué es?

**La Mesa del Chef** es una aplicación web para gestionar y visualizar el menú de un restaurante. Tiene tres vistas principales:

- **Menú público** muestra los platillos agrupados por categoría con filtros interactivos, precios en colones y un diseño tipo carta de restaurante.
- **Panel de administración** permite agregar, editar y eliminar platillos en tiempo real sin necesidad de recargar la página, protegido por autenticación.
- **Login** da acceso para el administrador del restaurante.

Los datos se sincronizan automáticamente entre todos los dispositivos conectados gracias a Firebase Realtime Database.

## 📸 Screenshots
<p align="center">
  <img src="https://github.com/user-attachments/assets/a49ead40-dad3-464b-9807-26ac88414e96" width="165" height="350"/>
  <img src="https://github.com/user-attachments/assets/8ddc441a-0ae4-4eed-b25c-7063b8786d4a" width="165" height="350"/>
  <img src="https://github.com/user-attachments/assets/bedc179f-b72e-45ea-a38b-b002b147c1ac" width="165" height="350"/>
  <img src="https://github.com/user-attachments/assets/91e7aea1-8030-47d9-b9e3-6f19e6c046d2" width="165" height="350"/>
</p>

## 🛠️ Stack

| Capa | Tecnología |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Routing | React Router |
| Animaciones | Framer Motion |
| Base de datos | Firebase Realtime Database |
| Autenticación | Firebase Auth |
| Tipografía | Playfair Display · Inter (Google Fonts) |
| Deploy | Cloudflare Pages |

> Componentes con CSS Modules — sin librería de UI externa, estilos propios por componente.

## ✨ Funcionalidades

- 📋 **Vista de menú** agrupada por categoría con filtros dinámicos (entradas, sopas, platos fuertes, postres, bebidas, otros)
- ⚡ **Sync en tiempo real** — los cambios del admin se reflejan al instante en el menú público
- ✏️ **CRUD completo** de platillos (nombre, precio, categoría, descripción, imagen)
- 🔐 **Rutas protegidas** — el panel de administración requiere inicio de sesión
- 🌐 **Indicador de conexión** Firebase
- 🔔 **Toast notifications** para feedback de acciones
- 📱 **Diseño responsive** — funciona en móvil y escritorio
- 🖼️ **Carga de imágenes** por platillo desde el panel admin

## 🏷️ Categorías disponibles

| Categoría |
|---|
| Entradas |
| Sopas |
| Platos fuertes |
| Postres |
| Bebidas |
| Otros |

## 📝 Resumen general del flujo

```text
👤 Usuario abre la app
   ↓
🌐 Cloudflare Pages sirve los archivos estáticos (build de Vite)
   ↓
🧩 El navegador carga el bundle de React
   ↓
🔥 firebase.ts inicializa el SDK de Firebase con las variables de entorno
   ↓
📡 Se abre un listener en tiempo real sobre los platillos en Realtime Database
   ↓
📋 El menú público renderiza los platillos agrupados por categoría
   ↓
🔐 El administrador inicia sesión en login
   ↓
⚙️ Desde el panel administrativo agrega, edita o elimina un platillo
   ↓
🔄 Firebase actualiza el nodo correspondiente en Realtime Database
   ↓
⚡ El listener dispara automáticamente en todos los dispositivos conectados
   ↓
✅ Cambios visibles al instante en menú sin recargar la página
```

## 📄 Licencia

Todos los derechos reservados · Moisés Abarca · 2026
