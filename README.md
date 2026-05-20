# ICook 🍽️

Aplicación mobile de recetas dulces y saladas desarrollada con React Native y Expo.

---

# 📱 Descripción

ICook es una aplicación orientada a usuarios que desean acceder de manera rápida y sencilla a distintas recetas de cocina desde el celular.

La app permite navegar entre categorías, visualizar recetas detalladas, marcar ingredientes y guardar recetas favoritas utilizando almacenamiento local.

---

# 🚀 Funcionalidades principales

- 📋 Listado dinámico de recetas con FlatList
- 🍰 Categoría de recetas dulces
- 🍕 Categoría de recetas saladas
- 📖 Pantalla de detalle para cada receta
- ✅ Checkboxes para ingredientes
- ❤️ Sistema de favoritos
- 💾 Persistencia de favoritos con AsyncStorage
- 🔄 Navegación entre pantallas con React Navigation

---

# 🛠 Tecnologías utilizadas

- React Native
- Expo
- React Navigation
- AsyncStorage
- JavaScript

---

# 📂 Estructura del proyecto

```bash
ICook/
│
├── assets/
├── data/
│   └── recetas.js
│
├── navigation/
│   └── Navigator.js
│
├── screens/
│   ├── HomeScreen.jsx
│   ├── DulcesScreen.jsx
│   ├── SaladasScreen.jsx
│   ├── DetailScreen.jsx
│   └── FavoritosScreen.jsx
│
├── storage/
│   └── favoritos.js
│
├── App.js
└── package.json

⚙️ Instalación

Clonar el repositorio:

git clone URL_DEL_REPOSITORIO

Instalar dependencias:

npm install

Iniciar el proyecto:

npx expo start

📌 Autor

Proyecto desarrollado por Manuel Demicheli para el curso de React Native en Coderhouse.