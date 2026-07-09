# ARQUITECTURA DE COMPONENTES

## Flujo de la Aplicación

```
App.jsx (Router)
│
├─── Rutas Públicas
│    │
│    ├─── / (Home)
│    │    ├── Navbar
│    │    ├── Hero
│    │    └── ProductGrid
│    │        └── ProductCard[] ← Firestore (productos)
│    │
│    └─── /admin (LoginAdmin)
│         └── LoginForm ← Firebase Auth
│
└─── Rutas Privadas (ProtectedRoute)
     │
     └─── /dashboard (Dashboard)
          ├── Header
          ├── ProductForm (crear/editar)
          └── ProductList
               ├── Desktop: Tabla
               └── Mobile: Tarjetas
```

---

## Jerarquía de Componentes

### App.jsx
- Router principal
- PrivateRoute wrapper
- Gestión de rutas

### Storefront (Cliente)

**Navbar.jsx**
- Props: none
- State: isOpen (menú hamburguesa)
- Hooks: useState
- Conexiones: react-router Link

**Hero.jsx**
- Props: none
- State: none
- Hooks: none
- Conexiones: ninguna

**ProductCard.jsx**
- Props: { product }
- State: none
- Hooks: none
- Conexiones: lucide-react Icons

**Home.jsx**
- Props: none
- State: via hooks
- Hooks: useProducts()
- Componentes: Navbar, Hero, ProductCard[]

### Dashboard (Admin)

**LoginAdmin.jsx**
- Props: none
- State: email, password, error, isLoading
- Hooks: useAuth(), useNavigate()
- Services: authService.login()

**ProductForm.jsx**
- Props: { product, onSubmit, onCancel }
- State: formData, errors
- Hooks: useState()
- Validaciones: cliente-side

**ProductList.jsx**
- Props: { products, onEdit, onDelete, isLoading }
- State: none
- Hooks: none
- Características: Desktop/Mobile responsive

**Dashboard.jsx**
- Props: none
- State: showForm, editingProduct, messages
- Hooks: useAuth(), useProducts(), useNavigate()
- Componentes: ProductForm, ProductList

---

## Hooks Personalizados

### useAuth()
```
Returns: {
  user,          // User object o null
  loading,       // boolean
  error,         // string
  login(),       // async function
  logout()       // async function
}
```

### useProducts()
```
Returns: {
  products,       // array[]
  loading,        // boolean
  error,          // string
  fetchProducts(),// async function
  addProduct(),   // async function
  updateProduct(),// async function
  deleteProduct() // async function
}
```

---

## Servicios

### firebase.js
```
Exports:
- auth (Firebase Auth)
- db (Firestore)
- app (Firebase App)
```

### authService.js
```
Methods:
- register(email, password)
- login(email, password)
- logout()
- onAuthStateChange(callback)
```

### productService.js
```
Methods:
- getAllProducts()
- getProductsByCategory(category)
- getProductById(id)
- createProduct(data)
- updateProduct(id, data)
- deleteProduct(id)
```

---

## Flujo de Datos

### Lectura de Productos
```
Home.jsx
  ↓ useProducts()
    ↓ productService.getAllProducts()
      ↓ Firebase Firestore (collection: productos)
        ↓ return products[]
      ↓ ProductCard[] (render)
```

### Crear Producto (Admin)
```
Dashboard.jsx
  ↓ ProductForm (submit)
    ↓ productService.createProduct(data)
      ↓ Firebase Firestore (add document)
        ↓ success/error response
      ↓ setProducts (state update)
      ↓ ProductList (re-render)
```

### Autenticación
```
LoginAdmin.jsx
  ↓ authService.login(email, password)
    ↓ Firebase Auth
      ↓ success → user object
      ↓ error → error message
    ↓ useAuth updates state
    ↓ navigate to /dashboard
```

---

## Estructura Mobile-First

### Breakpoints (Tailwind)
- **Base**: Mobile < 640px
- **sm**: Tablets 640px+
- **md**: Desktop 768px+
- **lg**: Large 1024px+

### Componentes Responsivos

**Navbar**
- Mobile: hamburger menu
- Desktop: full navigation

**ProductCard**
- Grid: 1 col → 2 col → 3 col

**ProductList**
- Mobile: stacked cards
- Desktop: table

**ProductForm**
- Mobile: full width inputs
- Desktop: side-by-side

---

## Conexión a Firestore

### Colección: productos
```
{
  id: string (auto)
  nombre: string
  categoria: string
  precio: number
  stock: number
  rutaImagen: string
  descripcion: string
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Índices (automáticos)
- nombre
- categoria
- precio
- stock

---

## Estado Global vs Local

### Global (Hooks)
- Auth user
- Products list

### Local (Component State)
- Form inputs
- Menu open/close
- Loading messages
- Edit mode

---

## Validaciones

### Client-Side (ProductForm)
- ✅ Nombre no vacío
- ✅ Categoría válida
- ✅ Precio positivo
- ✅ Stock positivo
- ✅ Imagen ruta válida

### Server-Side (Firebase Rules)
- ✅ Auth required
- ✅ Document ownership
- ✅ Data schema validation

---

**Arquitectura limpia, escalable y basada en Firebase Free Tier** 🌸
