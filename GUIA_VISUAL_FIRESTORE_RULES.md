# 📸 GUÍA VISUAL: Configurar Reglas de Firestore

## 🎯 Objetivo
Permitir que **dktoredev@gmail.com** pueda crear, editar y eliminar productos en Firestore.

---

## ✅ PASO 1: Ir a Firebase Console

### URL
```
https://console.firebase.google.com
```

### Luego:
1. Selecciona tu **proyecto** (Florecilla Silvestre)
2. En el menú izquierdo, ve a **"Firestore Database"**

---

## ✅ PASO 2: Hacer clic en "Rules"

En la pantalla de Firestore Database, hay 3 pestañas:
- **Data** (datos)
- **Indexes** (índices)
- **Rules** ← **HACES CLIC AQUÍ**

---

## ✅ PASO 3: Copiar las Reglas

En el editor de Rules, verás código que empieza con:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    ...
  }
}
```

### ELIMINA TODO y COPIA ESTO:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Todos pueden leer productos
    match /productos/{document=**} {
      allow read;
    }
    
    // Solo usuarios autenticados pueden crear/editar/eliminar
    match /productos/{document=**} {
      allow create, update, delete: if request.auth != null;
    }
    
    // Órdenes: solo usuarios autenticados
    match /ordenes/{document=**} {
      allow create, read, update, delete: if request.auth != null;
    }
  }
}
```

---

## ✅ PASO 4: Publicar Cambios

En la pantalla de Rules, verás un botón **azul** que dice:

### **"Publish"** ← HACES CLIC AQUÍ

⚠️ **IMPORTANTE**: 
- NO hagas clic en "Save as draft"
- DEBES hacer clic en **"Publish"**
- Espera a que aparezca un mensaje de confirmación

---

## ✅ PASO 5: Verificar que se Publicó

Después de hacer clic en Publish:
1. Espera 2-3 segundos
2. Deberías ver un **✅ checkmark** verde
3. El mensaje dice algo como "Rules updated successfully"

Si ves ❌ error, revisa:
- ¿Copiaste toda la regla correctamente?
- ¿No hay errores de sintaxis?
- ¿Hay comillas o paréntesis faltantes?

---

## ✅ PASO 6: Crear Usuario de Administrador

Ahora necesitas crear el usuario **dktoredev@gmail.com** en Firebase.

### En Firebase Console:
1. Ve a **Authentication** (en el menú izquierdo)
2. Haz clic en **"Users"**
3. Haz clic en el botón **"Add user"**

### Completa los campos:
```
Email:    dktoredev@gmail.com
Password: Tu contraseña fuerte (ej: CorrecaFlor2026!)
```

4. Haz clic en **"Create user"**

✅ Usuario creado

---

## ✅ PASO 7: Verificar que Firestore Database Existe

En Firebase Console, en Firestore Database:

Si ves esto:
```
⚠️ "Cloud Firestore doesn't exist yet"
    [Crear base de datos]
```

Haz clic en **"Crear base de datos"** y selecciona:
- **Ubicación**: Sudamérica (o la más cercana)
- **Modo de seguridad**: Modo de prueba

Después luego cambiarás a Production.

Si YA EXISTE:
✅ Continúa al siguiente paso

---

## ✅ PASO 8: Verificar Variables .env

En tu proyecto (en VS Code):

Abre el archivo: `.env`

Verifica que tenga algo como:
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=florecilla-silvestre.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=florecilla-silvestre
VITE_FIREBASE_STORAGE_BUCKET=florecilla-silvestre.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789...
VITE_FIREBASE_APP_ID=1:123456789:web:abc...
```

Si está vacío o falta algo:
1. Ve a Firebase Console > Project Settings (engranaje)
2. Copia las credenciales
3. Llena el `.env`

---

## ✅ PASO 9: Reiniciar la Aplicación

En VS Code Terminal:

```bash
# Si está corriendo, presiona Ctrl+C
Ctrl+C

# Reinicia
npm run dev
```

---

## ✅ PASO 10: Probar el Login

En el navegador:

1. Ve a: `http://localhost:5173/admin`
2. Ingresa:
   - **Email**: dktoredev@gmail.com
   - **Password**: La que creaste en Paso 6
3. Haz clic en **"Iniciar Sesión"**

### Resultado esperado:
```
✅ Si funciona: Redirige a /dashboard
❌ Si no funciona: Muestra error de contraseña/usuario
```

---

## ✅ PASO 11: Crear un Producto de Prueba

En el Dashboard:

1. Haz clic en **"+ Nuevo Producto"**
2. Completa el formulario:
   ```
   Nombre: Helado de Vainilla
   Categoría: Helados
   Precio: 450
   Stock: 10
   Ruta de Imagen: /images/helado.jpg
   Descripción: Delicioso helado
   ```
3. Haz clic en **"Crear Producto"**

### Resultado esperado:
```
✅ Muestra: "Producto agregado correctamente"
✅ Desaparece el formulario
✅ El producto aparece en la lista
```

---

## ✅ PASO 12: Verificar en Firebase Console

Para confirmar que el producto se guardó:

1. Ve a Firebase Console > Firestore Database
2. Haz clic en **"Data"**
3. Deberías ver una colección llamada **"productos"**
4. Dentro, tu producto "Helado de Vainilla"

---

## 🎉 ¡ÉXITO!

Si llegaste hasta aquí sin errores:

```
✅ Firestore configurado correctamente
✅ Usuario dktoredev@gmail.com creado
✅ Reglas publicadas
✅ Productos pueden crearse
✅ Dashboard funciona
```

---

## 🐛 SI ALGO SALIÓ MAL

### Error 1: "Missing or insufficient permissions"
```
→ Solución: Vuelve a Paso 3 y verifica que hiciste PUBLISH
→ No es suficiente guardar, DEBES PUBLICAR
```

### Error 2: "User not found"
```
→ Solución: Vuelve a Paso 6 y crea el usuario
→ Verifica que el email sea exacto
```

### Error 3: "Firestore Database doesn't exist"
```
→ Solución: Vuelve a Paso 7 y crea la base de datos
→ Selecciona modo "Prueba" por ahora
```

### Error 4: Variables .env vacías
```
→ Solución: Vuelve a Paso 8 y llena el .env
→ Copia desde Firebase Console > Project Settings
```

---

## 📋 RESUMEN RÁPIDO

| Paso | Qué hacer | Dónde |
|------|-----------|-------|
| 1 | Ir a Firebase Console | https://console.firebase.google.com |
| 2 | Hacer clic en Rules | Firestore Database > Rules |
| 3 | Copiar reglas | Editor de Rules |
| 4 | Publicar | Botón Publish (azul) |
| 5 | Verificar ✅ | Esperar confirmación |
| 6 | Crear usuario | Authentication > Add user |
| 7 | Verificar Database | Firestore Database |
| 8 | Llenar .env | Archivo .env |
| 9 | Reiniciar app | Terminal: Ctrl+C, npm run dev |
| 10 | Login | http://localhost:5173/admin |
| 11 | Crear producto | Dashboard > Nuevo Producto |
| 12 | Verificar | Firebase Console > Data |

---

## 💡 RECUERDA

💡 **PUBLISH es obligatorio** (no basta guardar)
💡 **Email debe ser exacto** (dktoredev@gmail.com)
💡 **Reinicia la app** después de cambios
💡 **Espera 2-3 segundos** después de publicar

---

**Si seguiste todos los pasos y aún no funciona:**

1. Abre la consola del navegador (F12)
2. Mira los errores en rojo
3. Comparte el error exacto
4. Revisaremos juntos

🌸 **¡Ahora debería funcionar!**
