# 🎴 Componente Tarjeta de Perfil Interactiva en React

## 📄 Descripción

Este proyecto consiste en un componente modular, dinámico y reutilizable desarrollado con **React.js** y estilizado mediante la metodología **BEM (Block Element Modifier)** en CSS3. Permite mostrar tarjetas de perfil interactivas que gestionan su propio estado de seguimiento ("Seguir" / "Siguiendo") de manera totalmente independiente.

---

## 🚀 Características

- **Renderizado Dinámico de Listas:** Procesamiento de arreglos de objetos para generar múltiples tarjetas dinámicamente utilizando `.map()` y asignación de llaves (`key`) únicas.
- **Manejo Eficiente de Props:** Uso de desestructuración de propiedades y paso implícito mediante el *Spread Operator* (`{...persona}`).
- **Estado Reactivo e Independiente:** Cada tarjeta mantiene su propio estado aislado mediante el hook `useState`.
- **Arquitectura BEM en CSS:** Estilos CSS organizados y desacoplados con convención `tarjeta__elemento--modificador`.
- **UI Dinámica:** Cambio condicional de clases y textos según el estado interno del componente.

---

## 🛠️ Tecnologías Utilizadas

- **React.js**
- **JavaScript (ES6+)**
- **HTML5 / JSX**
- **CSS3 (Metodología BEM)**

---

## 🧠 Proceso de Desarrollo

1. **Diseño e Interfaz del Componente:** Definición de la estructura JSX del componente `TarjetaPerfil` desestructurando las *props* directamente en los parámetros de la función (`nombre`, `profesion`, `biografia`, `habilidades`).
2. **Transformación de Datos:** Uso del método `.map()` para iterar sobre el arreglo de habilidades y sobre el arreglo principal de datos de usuarios (`datos`).
3. **Gestión de Estado:** Implementación del hook `useState` dentro del componente para controlar la interactividad del botón "Seguir" / "Siguiendo" de forma aislada en cada tarjeta.
4. **Estilizado Modular:** Creación del archivo `TarjetaPerfil.css` aplicando clases BEM e interpolación de cadenas (*template literals*) para alternar las clases visuales del botón según el estado.

---

## 👤 Autor

**Aldo Sandoval Zepeda** - Web Developer en formación  
Proyecto desarrollado como práctica de desarrollo web utilizando React.
