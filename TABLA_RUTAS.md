# 🗺️ TABLA DE RUTAS Y COMPONENTES

## RUTAS DE LA APLICACIÓN

```
App.jsx (BrowserRouter)
│
├── Public Routes
│   ├── GET  /                    → Home.jsx
│   │         Components: Navbar, Hero, ProductCard[]
│   │         Data: Firestore (productos)
│   │         Estado: useProducts()
│   │
│   └── GET  /admin              → LoginAdmin.jsx
│            Components: LoginForm
│            Auth: Firebase
│            Post: authService.login()
│
└── Private Routes (PrivateRoute wrapper)
    └── GET  /dashboard          → Dashboard.jsx
             Components: Header, ProductForm, ProductList
             Auth: Firebase
             CRUD: productService
             Estado: useProducts(), useAuth()
```

---

## MAPEO DE ARCHIVOS

### COMPONENTES → RUTAS

| Archivo | Ruta | Tipo | Acceso |
|---------|------|------|--------|
| Home.jsx | / | Página | Público |
| Navbar.jsx | / | Componente | Público |
| Hero.jsx | / | Componente | Público |
| ProductCard.jsx | / | Componente | Público |
| LoginAdmin.jsx | /admin | Página | Público |
| Dashboard.jsx | /dashboard | Página | Privado |
| ProductForm.jsx | /dashboard | Componente | Privado |
| ProductList.jsx | /dashboard | Componente | Privado |

---

## FLUJO DE NAVEGACIÓN

```
Inicio (/)
    ↓
├─→ Ver productos
│   └─→ ProductCard (clic)
│       └─→ Futuro: redirige a detalle
│
├─→ Click en logo
│   └─→ Vuelve a inicio
│
├─→ Click en Panel Admin
│   └─→ /admin (LoginAdmin)
│       ├─→ Ingresar credenciales
│       │   └─→ Validación Firebase
│       └─→ Si OK → /dashboard

/admin (LoginAdmin)
    ├─→ Botón Atrás (vuelve a /)
    ├─→ Login exitoso → /dashboard
    └─→ Error → Mostrar mensaje

/dashboard (Dashboard) - PROTEGIDO
    ├─→ Mostrar productos
    │   ├─→ Click Editar
    │   │   └─→ Abre ProductForm (modo edición)
    │   │       └─→ Guardar → actualiza ProductList
    │   └─→ Click Eliminar
    │       └─→ Confirmar → actualiza ProductList
    │
    ├─→ Click Agregar Nuevo
    │   └─→ Abre ProductForm (modo creación)
    │       └─→ Crear → agrega a ProductList
    │
    └─→ Click Cerrar Sesión
        └─→ Vuelve a /
```

---

## RELACIONES ENTRE COMPONENTES

### Padre-Hijo

```
App
├─ PrivateRoute
│  └─ Dashboard
│     ├─ ProductForm
│     └─ ProductList
│        └─ ProductCard (móvil)
│
├─ Home
│  ├─ Navbar
│  ├─ Hero
│  └─ ProductCard[] (grid)
│
└─ LoginAdmin
```

### Props Flow

```
Dashboard
  ↓ pass formData
ProductForm
  ↓ onSubmit (callback)
Dashboard
  ↓ pass products, onEdit, onDelete
ProductList
  ↓ pass product
ProductCard (móvil solo)
```

---

## SERVICIOS Y CONEXIONES

```
firebase.js (Config)
    ↓
├── authService.js
│   ├─ login()         → Firebase Auth
│   ├─ logout()        → Firebase Auth
│   └─ onAuthStateChange() → Firebase Auth
│
└── productService.js
    ├─ getAllProducts()      → Firestore
    ├─ createProduct()       → Firestore
    ├─ updateProduct()       → Firestore
    └─ deleteProduct()       → Firestore
```

---

## HOOKS Y COMPONENTES

### useAuth()
```
useAuth()
  ├─ user (estado)
  ├─ loading (estado)
  ├─ error (estado)
  ├─ login() (función)
  └─ logout() (función)

Usado en:
  ├─ LoginAdmin.jsx
  ├─ Dashboard.jsx
  └─ PrivateRoute (App.jsx)
```

### useProducts()
```
useProducts()
  ├─ products (estado)
  ├─ loading (estado)
  ├─ error (estado)
  ├─ addProduct() (función)
  ├─ updateProduct() (función)
  └─ deleteProduct() (función)

Usado en:
  ├─ Home.jsx
  └─ Dashboard.jsx
```

---

## CICLO DE VIDA DE DATOS

### 1. Cargar Productos (Home)
```
Home.jsx monta
    ↓
useProducts() inicializa
    ↓
productService.getAllProducts()
    ↓
Firestore colección 'productos'
    ↓
setProducts(data)
    ↓
render ProductCard[] con datos
```

### 2. Crear Producto (Dashboard)
```
ProductForm monta
    ↓
Usuario llena formulario
    ↓
Click "Crear"
    ↓
Validación local
    ↓
handleAddProduct()
    ↓
productService.createProduct()
    ↓
Firestore addDoc()
    ↓
setProducts(...) add nuevo
    ↓
ProductList re-render
```

### 3. Autenticación (LoginAdmin)
```
LoginAdmin.jsx monta
    ↓
Usuario ingresa email/password
    ↓
Click "Iniciar Sesión"
    ↓
authService.login()
    ↓
Firebase signInWithEmailAndPassword()
    ↓
setUser(userObject)
    ↓
useAuth() se actualiza globalmente
    ↓
navigate('/dashboard')
    ↓
PrivateRoute valida user
    ↓
Dashboard se renderiza
```

---

## ESTADO GLOBAL vs LOCAL

### Estado Global (Afecta múltiples componentes)
```
useAuth() global
  ├─ User autenticado
  ├─ Usado en: LoginAdmin, Dashboard, PrivateRoute
  └─ Persiste con Firebase

useProducts() en cada componente
  ├─ Products list
  ├─ Usado en: Home, Dashboard
  └─ Se sincroniza con Firestore
```

### Estado Local (Solo en componente)
```
Dashboard
  ├─ showForm (boolean)
  ├─ editingProduct (object/null)
  ├─ submitError (string)
  └─ submitSuccess (string)

Navbar
  └─ isOpen (menú hamburguesa)

ProductForm
  ├─ formData (object)
  └─ errors (object)

LoginAdmin
  ├─ email (string)
  ├─ password (string)
  ├─ error (string)
  └─ isLoading (boolean)
```

---

## VALIDACIONES Y FLUJOS

### Login
```
Input email + password
    ↓
Click "Iniciar Sesión"
    ↓
Validación HTML5 (required)
    ↓
authService.login()
    ↓
Firebase valida credenciales
    ├─ ✅ Exitoso → navigate('/dashboard')
    └─ ❌ Error → setError(mensaje)
```

### Crear Producto
```
Input all fields
    ↓
Click "Crear Producto"
    ↓
Validación local (nombre no vacío, precio > 0, etc)
    ├─ ❌ Errores → setErrors(), mostrar al usuario
    └─ ✅ OK → continúa
    ↓
productService.createProduct()
    ↓
Firestore addDoc()
    ├─ ✅ OK → setProducts update
    │         → resetForm
    │         → mostrar éxito
    └─ ❌ Error → setSubmitError()
```

---

## RUTAS DE PROTECCIÓN

```
App.jsx
  ├─ PrivateRoute wrapper
  │  ├─ Valida user != null
  │  ├─ Valida loading == false
  │  ├─ Si NO autenticado → navigate('/admin')
  │  └─ Si OK → renderiza componente
  │
  └─ Routes
     ├─ / (public)
     ├─ /admin (public)
     └─ /dashboard (private)
```

---

## RESPONSIVE BEHAVIOR

```
Navbar.jsx
  Mobile (<640px)
    ├─ Logo visible
    ├─ Hamburger button visible
    ├─ Menu items HIDDEN
    └─ onClick toggle isOpen
  
  Desktop (≥768px)
    ├─ Logo visible
    ├─ Hamburger HIDDEN
    ├─ Menu items visible
    └─ isOpen ignorado

ProductCard.jsx
  Grid classes: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3

ProductList.jsx
  Desktop: hidden md:block (tabla)
  Mobile: md:hidden (tarjetas)
```

---

## SINCRONIZACIÓN FIRESTORE

```
Real-time updates
  ├─ useAuth() → onAuthStateChanged()
  │  └─ Escucha cambios de usuario
  │
  └─ useProducts() → getDocs() [una sola vez al montar]
     └─ Carga inicial
        Nota: Para real-time, agregar onSnapshot()

Escrituras
  ├─ addDoc() → crea doc
  ├─ updateDoc() → actualiza doc
  └─ deleteDoc() → borra doc
```

---

## ESTRUCTURA ARCHIVOS ESPECIALES

### .env
```
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx
... (6 variables)
```

### package.json
```
scripts:
  - npm run dev     → npm run dev (puerto 5173)
  - npm run build  → vite build
  - npm run preview → vite preview
```

### tailwind.config.js
```
Extensiones:
  - colors (cream, rose)
  - content (archivos src)
```

---

## CHECKLIST FUNCIONALIDAD

### Home (/")
- [ ] Navbar muestra
- [ ] Hero visible
- [ ] Productos cargan de Firestore
- [ ] ProductCard responsive
- [ ] Link a /admin funciona

### Login (/admin)
- [ ] Formulario valida
- [ ] Login exitoso redirige a /dashboard
- [ ] Error muestra mensaje
- [ ] Loading state funciona

### Dashboard (/dashboard)
- [ ] Protegido: sin auth redirige a /admin
- [ ] Muestra productos
- [ ] Agregar producto funciona
- [ ] Editar producto funciona
- [ ] Eliminar producto funciona
- [ ] Logout funciona
- [ ] Responsive funciona

---

**Última actualización: 28 de abril de 2026** 🌸
