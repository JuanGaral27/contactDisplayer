# 📇 Gestor de Contactos Dinámico con Control de Acceso

Esta es una aplicación web moderna y reactiva desarrollada con **React** y **Vite**, diseñada para administrar agendas de contactos de manera eficiente, segura y con una experiencia de usuario altamente personalizable.

---

## 🚀 Características Principales

*   **🔑 Control de Acceso (Login/Registro):** Cuenta con un sistema de autenticación local. Incluye una **validación universal de correo electrónico** basada en el estándar matemático RFC 5322, capaz de procesar e identificar correos de más de 600 instituciones públicas, privadas o educativas sin configuraciones individuales o excepciones manuales.
*   **🎨 Interfaces Únicas y Fluídas (4 Vistas):** Permite cambiar en tiempo real entre cuatro filosofías de diseño totalmente opuestas utilizando **Tailwind CSS**:
    1.  *Clásica Corporativa:* Tarjeta ejecutiva premium con sombras suaves.
    2.  *Alta Densidad (CRM):* Lista horizontal ultra compacta optimizada para administración masiva.
    3.  *Sci-Fi Terminal:* Estética cyberpunk retro-futurista con código emulado en verde matriz.
    4.  *Neo-Minimalista:* Modo oscuro sofisticado en púrpura de medianoche con animaciones ligeras.
*   **👤 Avatar Inteligente de Respaldo:** El sistema detecta si un contacto se ha creado sin foto de perfil o si la URL de internet introducida está rota. En esos casos, renderiza de forma automática una silueta gris local estandarizada (`defaultpic.jpg`), adaptando su color y geometría según la vista activa.
*   **🛡️ Robustez en Datos:** Límites estrictos de caracteres en tiempo real (Nombres max. 20, Notas max. 40) y contraseñas alfanuméricas seguras de 8 a 14 caracteres.
*   **💾 Persistencia Local:** Todo el sistema de usuarios y la agenda de contactos se almacenan de forma segura en el `localStorage` del navegador.

---

## 🛠️ Tecnologías Utilizadas

*   **React 18 / 19** - Librería principal para la interfaz de usuario.
*   **Vite** - Entorno de desarrollo ultra rápido.
*   **Tailwind CSS** - Estilos modernos, responsivos y dinámicos a través de clases utilitarias.
*   **JavaScript (ES6+)** - Lógica del sistema y expresiones regulares (Regex) de estándar web.
