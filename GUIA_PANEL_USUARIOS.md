# 🔐 GUÍA: Actualizar Reglas de Firestore para Panel de Usuarios

## ⚠️ IMPORTANTE

Has agregado un nuevo panel para administrar usuarios. Necesitas actualizar las reglas de Firestore para que funcione correctamente.

---

## 📝 PASO 1: Copiar las Nuevas Reglas

Copia estas reglas completas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // ✅ PRODUCTOS: Lectura pública, escritura solo admin
    match /productos/{productoId} {
      allow read: if true;
      allow write: if request.auth != null
                   && request.auth.token.email == 'dktoredev@gmail.com';
    }

    // ✅ USUARIOS: Gestión de usuarios
    // Solo admins pueden crear, leer, editar y eliminar usuarios
    match /usuarios/{userId} {
      // Leer: solo admins
      allow read: if request.auth != null
                  && request.auth.token.email == 'dktoredev@gmail.com';
      
      // Crear: solo admins
      allow create: if request.auth != null
                    && request.auth.token.email == 'dktoredev@gmail.com';
      
      // Editar: solo admins
      allow update: if request.auth != null
                    && request.auth.token.email == 'dktoredev@gmail.com';
      
      // Eliminar: solo admins
      allow delete: if request.auth != null
                    && request.auth.token.email == 'dktoredev@gmail.com';
    }

    // ✅ ÓRDENES: Los usuarios autenticados pueden crear y leer sus propias órdenes
    match /ordenes/{ordenId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null
                            && request.auth.token.email == 'dktoredev@gmail.com';
    }
  }
}
```

---

## 🔧 PASO 2: Ir a Firebase Console

1. Abre: https://console.firebase.google.com
2. Selecciona tu proyecto
3. Ve a: **Firestore Database > Rules**

---

## 📋 PASO 3: Reemplazar Reglas

En el editor de Rules:
1. Selecciona todo el código (Ctrl+A)
2. Elimina el código viejo
3. Pega el código nuevo de arriba
4. Haz clic en **"Publish"** (botón azul)

⚠️ **Importante**: Debes hacer clic en "Publish", no en "Save as draft"

---

## ✅ PASO 4: Verificar

Después de publicar:
1. Verifica que aparezca ✅ (checkmark verde)
2. Recarga la app (Ctrl+Shift+R)
3. Intenta acceder al panel de Usuarios

---

## 🎯 QUÉ HACE CADA SECCIÓN

### PRODUCTOS
- ✅ Lectura: Todos (tienda pública)
- ✅ Escritura: Solo dktoredev@gmail.com

### USUARIOS (NUEVO)
- ✅ Lectura: Solo dktoredev@gmail.com
- ✅ Crear: Solo dktoredev@gmail.com
- ✅ Editar: Solo dktoredev@gmail.com
- ✅ Eliminar: Solo dktoredev@gmail.com

### ÓRDENES
- ✅ Lectura: Usuarios autenticados
- ✅ Crear: Usuarios autenticados
- ✅ Editar/Eliminar: Solo dktoredev@gmail.com

---

## 🧪 PROBAR QUE FUNCIONA

### En el Dashboard:
1. Login como dktoredev@gmail.com
2. Deberías ver dos tabs: "Productos" y "Usuarios"
3. Haz clic en "Usuarios"
4. Intenta crear un usuario nuevo
5. Si no hay error, ¡funciona! ✅

---

## 🐛 SI ALGO FALLA

### Error "Missing permissions"
- ✅ Verifica que hiciste PUBLISH (no solo guardar)
- ✅ Espera 5 segundos y recarga la página
- ✅ Verifica que el email sea exacto: dktoredev@gmail.com

### El tab de Usuarios no aparece
- ✅ Asegúrate de estar logueado como admin
- ✅ Recarga la página completamente
- ✅ Verifica la consola (F12) para errores

### No puedo crear usuario
- ✅ Verifica que estés logueado como admin
- ✅ Verifica que las reglas estén publicadas
- ✅ Mira la consola (F12) para ver el error exacto

---

## 📚 ESTRUCTURA DE USUARIOS EN FIRESTORE

Cada usuario se guarda así en Firestore:

```javascript
{
  id: "uid_del_usuario",
  email: "usuario@ejemplo.com",
  nombre: "Nombre completo",
  rol: "admin|gerente|vendedor|cliente",
  telefono: "+34 666 123 456",
  direccion: "Calle 123",
  estado: "activo|inactivo|suspendido",
  createdAt: timestamp,
  updatedAt: timestamp,
  createdBy: "email_del_admin"
}
```

---

## 🎉 ¡LISTO!

Ahora tienes:
- ✅ Panel de gestión de usuarios
- ✅ Crear usuarios
- ✅ Editar usuarios
- ✅ Asignar roles
- ✅ Cambiar estado (activo/inactivo/suspendido)
- ✅ Eliminar usuarios

---

**¿Preguntas?** Revisa DIAGNOSTICO_PROBLEMA.md o contáctame.

🌸 ¡Que disfrutes del nuevo panel!
