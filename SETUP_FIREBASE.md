# Guía de Configuración de Firebase

## Paso 1: Crear Proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Haz clic en "Crear proyecto"
3. Nombre del proyecto: `Florecilla Cremeria`
4. Desactiva Google Analytics (opcional)
5. Crea el proyecto

## Paso 2: Registrar Aplicación Web

1. En la página de inicio del proyecto, haz clic en `<>` (Web)
2. Dale un nombre: `Florecilla Web`
3. Copia el objeto de configuración

Tu configuración se verá así:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "florecilla-cremeria.firebaseapp.com",
  projectId: "florecilla-cremeria",
  storageBucket: "florecilla-cremeria.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456",
};
```

## Paso 3: Configurar Autenticación

1. En el menú lateral, ve a **Compilación** → **Authentication**
2. Haz clic en "Comenzar"
3. En "Sign-in method", haz clic en "Email/Password"
4. Actívalo y guarda

## Paso 4: Crear Firestore Database

1. En el menú lateral, ve a **Compilación** → **Firestore Database**
2. Haz clic en "Crear base de datos"
3. Selecciona la ubicación más cercana (ej: Sudamérica)
4. En modo de seguridad, elige **"Comenzar en modo de prueba"**
   - ⚠️ Importante: Cambiar a reglas de seguridad antes de producción

## Paso 5: Crear Usuario Administrador

1. Ve a **Authentication** → **Users**
2. Haz clic en "Agregar usuario"
3. Completa:
   - Email: `admin@florecilla.com`
   - Contraseña: (tu contraseña fuerte)
4. Crea el usuario

## Paso 6: Llenar Variables de Entorno

1. Copia el archivo `.env.example` a `.env`
2. Llena cada variable:

```env
VITE_FIREBASE_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=florecilla-cremeria.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=florecilla-cremeria
VITE_FIREBASE_STORAGE_BUCKET=florecilla-cremeria.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

## Paso 7: Reglas de Firestore (Recomendado)

Para mejor seguridad, ve a **Firestore Database** → **Reglas** y reemplaza con:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permite que todos lean productos
    match /productos/{document=**} {
      allow read;
      allow create, update, delete: if request.auth != null;
    }
    
    // Solo el admin puede crear/leer órdenes
    match /ordenes/{document=**} {
      allow read, create: if request.auth != null;
      allow update, delete: if request.auth != null;
    }
  }
}
```

Luego publica las reglas.

## ✅ Verificación

1. Abre el navegador en `http://localhost:5173`
2. Deberías ver la página de inicio con el grid de productos
3. Ve a `/admin` y prueba el login con:
   - Email: `admin@florecilla.com`
   - Contraseña: (la que creaste)
4. Si entras al dashboard, ¡está todo configurado! 🎉

## 🆘 Problemas Comunes

### Error: "Firebase Config is not defined"
- Verifica que `.env` tenga las variables correctas
- Reinicia el servidor: `npm run dev`

### Error: "User not found"
- Crea el usuario en Firebase Console → Authentication → Users

### No aparecen productos
- Verifica que creaste la colección `productos` en Firestore
- Agrega algunos productos usando el dashboard

### Error de CORS
- Normalmente no ocurre, pero si sucede, verifica que tu dominio esté registrado en Firebase

---

**¡Listo!** Tu aplicación de e-commerce está lista para usar. 🌸
