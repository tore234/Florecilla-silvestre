# 🚀 QUICK START - INICIO RÁPIDO

## 5 MINUTOS PARA EMPEZAR

### 1️⃣ Instalar dependencias (1 min)
```bash
cd Cremeria-flor
npm install
```

### 2️⃣ Copiar variables de entorno (30 seg)
```bash
cp .env.example .env
```

### 3️⃣ Configurar Firebase (3 min)
- Ve a [Firebase Console](https://console.firebase.google.com)
- Crea un proyecto llamado "Florecilla Cremeria"
- Habilita Authentication (Email/Password)
- Crea Firestore Database
- Copia las credenciales a `.env`
- Ver: `SETUP_FIREBASE.md` para instrucciones detalladas

### 4️⃣ Iniciar servidor (30 seg)
```bash
npm run dev
```

### 5️⃣ Abre en tu navegador
```
http://localhost:5173
```

---

## 📂 ESTRUCTURA DEL PROYECTO

```
Cremeria-flor/
├── src/
│   ├── components/
│   │   ├── Storefront/     ← Componentes de tienda
│   │   └── Dashboard/      ← Componentes de admin
│   ├── pages/              ← Páginas principales
│   ├── services/           ← Conexión a Firebase
│   ├── hooks/              ← Hooks personalizados
│   ├── App.jsx             ← Router principal
│   └── index.css           ← Estilos globales
├── public/images/          ← Imágenes de productos
└── README.md               ← Documentación completa
```

---

## 🔑 RUTAS PRINCIPALES

| Ruta | Descripción | Acceso |
|------|-------------|--------|
| `/` | Home - Tienda pública | Público |
| `/admin` | Login administrador | Público |
| `/dashboard` | Panel de control | Solo admin |

---

## 👥 CREDENCIALES DE PRUEBA

Después de configurar Firebase:

**Email:** admin@florecilla.com
**Contraseña:** (la que creaste en Firebase)

---

## 🏗️ FUNCIONALIDADES PRINCIPALES

### Storefront (Cliente)
- ✅ Ver productos desde Firestore
- ✅ Carrito (interfaz preparada)
- ✅ 100% Responsivo

### Dashboard (Admin)
- ✅ Login seguro con Firebase
- ✅ CRUD completo de productos
- ✅ Tabla en desktop, tarjetas en móvil
- ✅ Gestión rápida de stock

---

## 📱 PRUEBA EN MÓVIL

```bash
# Ver IP local
npm run dev

# Desde otro dispositivo en la red:
http://tu-ip-local:5173
```

---

## 🆘 PROBLEMAS COMUNES

### ❌ "Module not found"
```bash
npm install
```

### ❌ "Firebase not configured"
- Verifica que `.env` tenga todas las variables
- Reinicia: `Ctrl+C` y `npm run dev`

### ❌ "Can't login"
- Verifica que creaste usuario en Firebase Console
- Email: `admin@florecilla.com`

### ❌ No aparecen productos
- Agrega productos desde Dashboard
- O ver: `PRODUCTOS_EJEMPLO.md`

---

## 📚 DOCUMENTACIÓN COMPLETA

- **README.md** - Documentación completa
- **SETUP_FIREBASE.md** - Configuración detallada
- **PRODUCTOS_EJEMPLO.md** - Ejemplo de datos
- **ESTRUCTURA_ORDENES.json** - Estructura para órdenes futuras
- **RESUMEN_PROYECTO.md** - Resumen de características

---

## 🎨 PERSONALIZACIÓN

### Cambiar colores
Edita `tailwind.config.js` - sección `colors`

### Agregar categorías
Edita `src/components/Dashboard/ProductForm.jsx` - sección `<select>`

### Cambiar nombre de tienda
Busca "Florecilla" en los componentes y reemplaza

---

## 🎯 PRÓXIMOS PASOS RECOMENDADOS

1. ✅ Instalar y ejecutar
2. ✅ Agregar productos de ejemplo
3. ✅ Probar login admin
4. ✅ Probar CRUD de productos
5. ⏳ Implementar carrito (futuro)
6. ⏳ Integrar pagos (futuro)

---

## 💡 TIPS

- Las imágenes se cargan desde `/images/` o URLs externas
- Usa nombres descriptivos para productos
- Mantén el stock actualizado desde el dashboard
- Haz backup de tus datos de Firestore regularmente

---

**¡Listo para empezar! 🌸**

Problemas? Revisa los archivos de documentación incluidos.
