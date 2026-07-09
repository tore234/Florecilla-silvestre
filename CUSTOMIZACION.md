# 🎨 GUÍA DE CUSTOMIZACIÓN

Este archivo te enseña cómo personalizar Florecilla Cremería según tus necesidades.

---

## 🏷️ CAMBIAR NOMBRE DE LA TIENDA

### 1. Logo en Navbar
**Archivo**: `src/components/Storefront/Navbar.jsx`

Busca:
```jsx
<h1 className="text-2xl font-bold text-cream-600">🌸 Florecilla</h1>
```

Cambia a:
```jsx
<h1 className="text-2xl font-bold text-cream-600">Tu Logo Aquí</h1>
```

### 2. Título en Dashboard
**Archivo**: `src/pages/Dashboard.jsx`

Busca:
```jsx
<h1 className="text-3xl font-bold text-cream-600">🌸 Florecilla - Admin</h1>
```

Cambia a:
```jsx
<h1 className="text-3xl font-bold text-cream-600">Tu Tienda - Admin</h1>
```

### 3. HTML Title
**Archivo**: `index.html`

Busca:
```html
<title>Florecilla Cremería - Tienda Online</title>
```

Cambia a:
```html
<title>Tu Tienda - Tienda Online</title>
```

### 4. Footer
**Archivo**: `src/pages/Home.jsx`

Busca:
```jsx
<p>&copy; 2026 Florecilla Cremería. Todos los derechos reservados.</p>
```

Cambia a:
```jsx
<p>&copy; 2026 Tu Tienda. Todos los derechos reservados.</p>
```

---

## 🎨 CAMBIAR COLORES

**Archivo**: `tailwind.config.js`

### Cambiar Primario (Cream)
```javascript
colors: {
  cream: {
    50: '#fffbf5',
    100: '#fff8ed',
    200: '#ffefd5',
    300: '#ffe4b3',
    400: '#ffd480',
    500: '#ffc94d',  // ← Cambiar este (600 es el usado)
    600: '#ffb700',  // ← Principal
    700: '#e6a200',
    800: '#cc8800',
    900: '#b37000',
  },
}
```

### Cambiar Secundario (Rose)
```javascript
rose: {
  400: '#f43f5e',   // ← Cambiar
  500: '#e11d48',   // ← O este
  600: '#be185d',   // ← O este
}
```

### Usar Colores Predefinidos de Tailwind
En lugar de custom, puedes usar directamente:
```jsx
className="bg-blue-600 hover:bg-blue-700"
className="bg-purple-600 hover:bg-purple-700"
className="bg-green-600 hover:bg-green-700"
```

---

## 📦 AGREGAR CATEGORÍAS

**Archivo**: `src/components/Dashboard/ProductForm.jsx`

Busca:
```jsx
<select
  name="categoria"
  value={formData.categoria}
  onChange={handleChange}
  className={`w-full px-4 py-2 border rounded-lg...`}
>
  <option value="Helados">Helados</option>
  <option value="Postres">Postres</option>
  <option value="Bebidas">Bebidas</option>
  <option value="Extras">Extras</option>
</select>
```

Agrega:
```jsx
<option value="Tu Categoría">Tu Categoría</option>
```

**Ejemplo**: Agregar "Smoothies"
```jsx
<option value="Smoothies">Smoothies</option>
```

---

## ➕ AGREGAR CAMPOS A PRODUCTOS

### Agregar nuevo campo (Ej: "Ingredientes")

**Paso 1**: `src/components/Dashboard/ProductForm.jsx`

Agrega en la inicialización:
```jsx
const [formData, setFormData] = useState({
  nombre: '',
  categoria: '',
  precio: 0,
  stock: 0,
  rutaImagen: '',
  descripcion: '',
  ingredientes: '',  // ← Nuevo campo
});
```

Agrega el input:
```jsx
<div>
  <label className="block text-gray-700 font-medium mb-1">
    Ingredientes
  </label>
  <textarea
    name="ingredientes"
    value={formData.ingredientes}
    onChange={handleChange}
    placeholder="Ej: Leche, azúcar, vainilla..."
    rows="2"
    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
  />
</div>
```

**Paso 2**: `src/services/productService.js`

El servicio ya crea automáticamente cualquier campo en formData, así que no necesita cambios.

**Paso 3**: `src/components/Storefront/ProductCard.jsx`

Agrega a la tarjeta:
```jsx
{product.ingredientes && (
  <p className="text-sm text-gray-500 mb-2">
    Ingredientes: {product.ingredientes}
  </p>
)}
```

---

## 🖼️ CAMBIAR IMÁGENES DE PRODUCTOS

### Opción 1: Usar imágenes locales
1. Coloca tu imagen en `public/images/`
2. Nombra: `mi-producto.jpg`
3. En formulario: `/images/mi-producto.jpg`

### Opción 2: Usar URLs externas
```
https://ejemplo.com/imagen.jpg
https://via.placeholder.com/300x200?text=Mi+Producto
```

### Opción 3: URLs de CDN populares
- Unsplash: `https://unsplash.com/random?query=helado`
- Pexels: `https://www.pexels.com/`
- Pixabay: `https://pixabay.com/`

---

## 📧 CAMBIAR EMAIL DE ADMIN

### En Firebase
1. Ve a Firebase Console > Authentication
2. Encuentra el usuario actual
3. Haz clic en los 3 puntos
4. Selecciona "Delete user"
5. Crea nuevo usuario con el email que quieras

### En documentación
Busca en todos los .md:
```
admin@florecilla.com
```

Reemplaza con tu email.

---

## 🛡️ AGREGAR MÁS USUARIOS ADMIN

### En Firebase Console
1. Authentication > Users
2. "Add user"
3. Ingresa nuevo email
4. Ingresa contraseña

Todos los usuarios creados pueden acceder al dashboard.

---

## 🔗 AGREGAR RUTAS NUEVAS

**Archivo**: `src/App.jsx`

Importa la página:
```jsx
import MiPagina from './pages/MiPagina'
```

Agrega la ruta:
```jsx
<Route path="/mi-ruta" element={<MiPagina />} />
```

**Ejemplo**: Agregar página "Acerca de"
```jsx
<Route path="/about" element={<AcercaDe />} />
```

---

## 🔐 CAMBIAR REGLAS DE FIRESTORE

**Archivo**: Firebase Console > Firestore > Rules

Actual (permisivo - solo para desarrollo):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /productos/{document=**} {
      allow read;
      allow create, update, delete: if request.auth != null;
    }
  }
}
```

Más seguro (producción):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /productos/{document=**} {
      allow read;
      allow create, update, delete: if request.auth != null && 
        request.auth.token.email == 'admin@florecilla.com';
    }
  }
}
```

---

## 🎯 CAMBIAR PÁGINA DE INICIO (HOME)

**Archivo**: `src/pages/Home.jsx`

Puedes agregar más secciones:

```jsx
// Agregar categorías
<div className="mb-12">
  <h3 className="text-2xl font-bold mb-6">Helados</h3>
  {/* Filtrar y mostrar */}
</div>

// Agregar banner adicional
<div className="bg-rose-500 text-white py-12 my-12">
  <p className="text-center text-xl">¡Oferta especial!</p>
</div>
```

---

## 📱 CAMBIAR BREAKPOINTS

**Archivo**: `tailwind.config.js`

```javascript
theme: {
  screens: {
    'sm': '640px',
    'md': '768px',
    'lg': '1024px',
    'xl': '1280px',
  }
}
```

---

## 🔍 AGREGAR BÚSQUEDA

**Paso 1**: Agregar input en Home
```jsx
const [search, setSearch] = useState('')

<input
  type="text"
  placeholder="Buscar productos..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="w-full px-4 py-2 border rounded-lg"
/>
```

**Paso 2**: Filtrar productos
```jsx
const filtered = products.filter(p =>
  p.nombre.toLowerCase().includes(search.toLowerCase())
)

// Renderizar filtered en lugar de products
```

---

## 💰 CAMBIAR MONEDA

Busca en `ProductCard.jsx`:
```jsx
${product.precio.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
```

Cambia `es-ES` según tu país:
- `en-US` para dólares
- `pt-BR` para reales
- `fr-FR` para euros

---

## 🌐 CAMBIAR IDIOMA

### Cambiar todos los textos:

1. Navbar: `src/components/Storefront/Navbar.jsx`
2. Hero: `src/components/Storefront/Hero.jsx`
3. Home: `src/pages/Home.jsx`
4. Dashboard: `src/pages/Dashboard.jsx`
5. Forms: `src/components/Dashboard/ProductForm.jsx`

Busca y reemplaza según necesites.

---

## 🚀 AGREGAR NUEVA FUNCIONALIDAD

### Estructura recomendada
1. **Crear servicio** en `src/services/`
2. **Crear hook** en `src/hooks/`
3. **Crear componentes** en `src/components/`
4. **Crear página** en `src/pages/` si es necesario
5. **Agregar ruta** en `App.jsx`
6. **Documentar** los cambios

---

## 🧪 PRUEBAS RÁPIDAS

Después de hacer cambios:

```bash
# Verificar que no hay errores
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

---

## 📝 MEJORES PRÁCTICAS

1. **Siempre hacer backup** antes de cambios importantes
2. **Usar git** para versionar cambios
3. **Testar en móvil** después de cambios
4. **Revisar consola** (F12) para errores
5. **Validar en Firestore** que los datos se guardaron

---

## 🎓 RECURSOS

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Firebase](https://firebase.google.com)
- [React Router](https://reactrouter.com)

---

**¡Listo para customizar!** 🎨

Cualquier duda, revisa la documentación incluida.
