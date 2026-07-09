# Guía Rápida - Productos de Ejemplo

## Datos para insertar en Firestore (Colección: productos)

Puedes insertar estos productos directamente desde Firebase Console o usando el dashboard.

### Ejemplo 1: Helado de Vainilla
```json
{
  "nombre": "Helado de Vainilla Cremoso",
  "categoria": "Helados",
  "precio": 450,
  "stock": 30,
  "rutaImagen": "/images/helado-vainilla.jpg",
  "descripcion": "Helado clásico de vainilla suave y cremoso, perfecto para cualquier hora del día."
}
```

### Ejemplo 2: Helado de Chocolate
```json
{
  "nombre": "Helado de Chocolate Oscuro",
  "categoria": "Helados",
  "precio": 500,
  "stock": 25,
  "rutaImagen": "/images/helado-chocolate.jpg",
  "descripcion": "Helado de chocolate intenso con cacao premium, ideal para los amantes del chocolate."
}
```

### Ejemplo 3: Postre de Frutos Rojos
```json
{
  "nombre": "Postre de Frutos Rojos",
  "categoria": "Postres",
  "precio": 550,
  "stock": 15,
  "rutaImagen": "/images/postre-frutos.jpg",
  "descripcion": "Cremoso postre con frutos rojos frescos. Una delicia irresistible."
}
```

### Ejemplo 4: Bebida de Café Helado
```json
{
  "nombre": "Café Helado con Leche",
  "categoria": "Bebidas",
  "precio": 300,
  "stock": 40,
  "rutaImagen": "/images/cafe-helado.jpg",
  "descripcion": "Bebida refrescante de café con leche, perfecta para días calurosos."
}
```

### Ejemplo 5: Topping de Chocolate
```json
{
  "nombre": "Topping de Chocolate",
  "categoria": "Extras",
  "precio": 100,
  "stock": 50,
  "rutaImagen": "/images/topping-chocolate.jpg",
  "descripcion": "Chocolate derretido para adornar tus helados y postres favoritos."
}
```

---

## Cómo agregar estos productos

### Opción 1: Usando el Dashboard (Recomendado)
1. Ve a `http://localhost:5173/admin`
2. Inicia sesión con tu cuenta admin
3. Haz clic en "Agregar Nuevo Producto"
4. Completa el formulario con los datos anteriores
5. Haz clic en "Crear Producto"

### Opción 2: Directamente desde Firebase Console
1. Ve a https://console.firebase.google.com
2. Selecciona tu proyecto
3. Ve a Firestore Database
4. Crea una nueva colección llamada `productos`
5. Agrega documentos manualmente con los campos anteriores

### Rutas de Imagen Recomendadas

Puedes usar:
- **Rutas locales**: `/images/nombre-archivo.jpg` (agregar archivos a `public/images/`)
- **URLs externas**: `https://ejemplo.com/imagen.jpg`
- **Placeholder**: `https://via.placeholder.com/300x200?text=Tu+Producto`

---

## Estructura de Carpetas para Imágenes

```
public/
├── images/
│   ├── helado-vainilla.jpg
│   ├── helado-chocolate.jpg
│   ├── postre-frutos.jpg
│   ├── cafe-helado.jpg
│   └── topping-chocolate.jpg
```

Para usar imágenes locales:
1. Descarga o crea tus imágenes (recomendado: 300x200px)
2. Coloca los archivos en `public/images/`
3. En el formulario, usa: `/images/nombre-archivo.jpg`

---

## Categorías Disponibles

- **Helados**: Productos congelados principales
- **Postres**: Postres variados y complementos dulces
- **Bebidas**: Bebidas frías y calientes
- **Extras**: Toppings, agregados y extras

Puedes agregar más categorías editando el componente `ProductForm.jsx`.
