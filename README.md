# Florecilla Cremería - Documentación del E-Commerce

## 📋 Índice
1. [Estructura del Proyecto](#estructura-del-proyecto)
2. [Instalación y Setup](#instalación-y-setup)
3. [Configuración de Firebase](#configuración-de-firebase)
4. [Componentes Principales](#componentes-principales)
5. [Estructura de Datos Firestore](#estructura-de-datos-firestore)
6. [Guía de Características](#guía-de-características)
7. [Mobile-First Design](#mobile-first-design)

---

## 🗂️ Estructura del Proyecto

```
Cremeria-flor/
├── public/
│   └── images/              # Imágenes de productos (locales)
├── src/
│   ├── components/
│   │   ├── Storefront/      # Componentes de la tienda pública
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── ProductCard.jsx
│   │   └── Dashboard/       # Componentes del panel admin
│   │       ├── ProductForm.jsx
│   │       └── ProductList.jsx
│   ├── pages/               # Páginas principales
│   │   ├── Home.jsx         # Página principal del storefront
│   │   ├── LoginAdmin.jsx   # Login de administrador
│   │   └── Dashboard.jsx    # Panel administrativo
│   ├── services/            # Servicios y conexiones
│   │   ├── firebase.js      # Configuración de Firebase
│   │   ├── authService.js   # Servicio de autenticación
│   │   └── productService.js # Servicio de productos
│   ├── hooks/               # Hooks personalizados
│   │   ├── useAuth.js       # Hook para autenticación
│   │   └── useProducts.js   # Hook para productos
│   ├── App.jsx              # Router principal
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── .env.example
```

---

## 🚀 Instalación y Setup

### 1. Clonar/Descargar el Proyecto
```bash
cd Cremeria-flor
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Configurar Variables de Entorno
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Llenar .env con tus credenciales de Firebase
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
# ... (ver .env.example)
```

### 4. Iniciar el Servidor de Desarrollo
```bash
npm run dev
```

El proyecto se abrirá en `http://localhost:5173`

### 5. Build para Producción
```bash
npm run build
```

---

## 🔥 Configuración de Firebase

### Pasos para obtener tus credenciales:

1. **Crear un proyecto en Firebase Console**: https://console.firebase.google.com
2. **Habilitar Authentication**:
   - Ir a Authentication > Sign-in method
   - Activar "Email/Password"
3. **Habilitar Firestore Database**:
   - Ir a Firestore Database
   - Crear base de datos en modo "comenzar en modo de prueba"
4. **Copiar credenciales**:
   - Ir a Project Settings
   - Copiar el objeto de configuración y llenar el `.env`

### Crear Usuario Administrador:
En Firebase Console, ve a Authentication > Users > Add user
```
Email: admin@florecilla.com
Password: tu_contraseña_segura
```

---

## 🎨 Componentes Principales

### Storefront (Cliente)

#### **Navbar.jsx**
- Logo y menú de navegación
- Menú hamburguesa responsivo (móvil)
- Icono de carrito (preparado para futuro)
- Link a panel admin

#### **Hero.jsx**
- Sección de publicidad
- Banner atractivo con colores cálidos
- Llamada a acción

#### **ProductCard.jsx**
- Tarjeta de producto responsiva
- Imagen del producto
- Información: nombre, categoría, precio, stock
- Botón "Agregar al carrito"

### Dashboard (Admin)

#### **LoginAdmin.jsx**
- Formulario de login con Firebase Auth
- Validaciones
- Redirección automática si ya está autenticado

#### **ProductForm.jsx**
- Formulario para crear/editar productos
- Campos: Nombre, Categoría, Precio, Stock, Ruta de Imagen
- Validaciones en cliente
- Cancelación de edición

#### **ProductList.jsx**
- **Desktop**: Tabla responsive
- **Móvil**: Tarjetas apiladas
- Botones de editar y eliminar
- Indicador visual de stock

---

## 💾 Estructura de Datos Firestore

### Colección: `productos`
```javascript
{
  id: "PROD-001",                           // Auto-generado por Firestore
  nombre: "Helado de Vainilla",
  categoria: "Helados",
  precio: 450,
  stock: 25,
  rutaImagen: "/images/helado-vainilla.jpg", // O URL externa
  descripcion: "Delicioso helado de vainilla cremosa",
  createdAt: "2026-04-28T10:30:00Z",
  updatedAt: "2026-04-28T10:30:00Z"
}
```

### Colección: `ordenes` (Futuro)
Ver archivo `ESTRUCTURA_ORDENES.json` para la estructura completa de órdenes.

---

## 📱 Mobile-First Design

### Tailwind CSS Breakpoints
- **sm**: 640px (tablets pequeñas)
- **md**: 768px (tablets grandes)
- **lg**: 1024px (desktop)

### Componentes Responsivos
- **Navbar**: Menú hamburguesa en móvil
- **ProductCard**: Grid 1 col (móvil) → 2 cols (tablet) → 3 cols (desktop)
- **ProductList**: Tarjetas (móvil) → Tabla (desktop)
- **Dashboard**: Botones y formularios optimizados para touch

### Optimización para Móviles
- Buttons con padding amplio para fácil toque
- Imágenes optimizadas con fallback
- Colores cálidos y legibles
- Espaciado generoso

---

## 🎯 Guía de Características

### Storefront
- ✅ Visualización de productos desde Firestore
- ✅ Carrito (interfaz preparada, lógica pendiente)
- ✅ Responsivo Mobile-First
- ✅ Buscador y filtros (preparado para futuro)

### Dashboard
- ✅ Login con Firebase Auth
- ✅ CRUD completo de productos
- ✅ Edición rápida de stock
- ✅ Responsivo con interfaz táctil

### Futuro (No Implementado Aún)
- ⏳ Carrito de compras
- ⏳ Checkout y pagos (integración con Mercado Pago/Stripe)
- ⏳ Órdenes y entregas
- ⏳ Sistema de notificaciones
- ⏳ Reseñas de productos
- ⏳ Descuentos y cupones

---

## 🛡️ Notas de Seguridad

### Firebase Rules (Recomendado)
Actualizar las reglas de Firestore en Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Solo autenticados pueden leer productos
    match /productos/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == "admin_uid";
    }
    
    // Solo el admin puede leer/escribir órdenes
    match /ordenes/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == "admin_uid";
    }
  }
}
```

---

## 📝 Colores Personalizados

Se utilizan colores cálidos y cremosos para la identidad visual:

| Color | Uso |
|-------|-----|
| cream-600 (#ffb700) | Primario (botones, logos) |
| cream-100 (#fff8ed) | Fondos claros |
| rose-500 (#e11d48) | Acentos (carrito, destacados) |
| gray-800 | Texto principal |

---

## 🤝 Soporte

Para preguntas o problemas:
1. Revisar la consola del navegador (F12)
2. Verificar credenciales de Firebase
3. Revisar logs de Firestore

---

**Última actualización**: 28 de abril de 2026
