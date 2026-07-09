# 🔍 DIAGNÓSTICO: Verificar el Estado del Proyecto

Usa esta guía para identificar exactamente qué está faltando configurar.

---

## ✅ VERIFICACIÓN 1: Firestore Database Existe

### En Firebase Console:
1. Ve a **Firestore Database**
2. ¿Ves una página que dice "Crear base de datos"?

```
❌ SÍ → Debes crearla (ver Paso 7 de GUIA_VISUAL_FIRESTORE_RULES.md)
✅ NO → Continúa a Verificación 2
```

---

## ✅ VERIFICACIÓN 2: Las Reglas están Publicadas

### En Firebase Console > Firestore Database > Rules:
1. Mira el código en el editor
2. ¿Dice al inicio: `rules_version = '2';`?
3. ¿Hay líneas que dicen `match /productos/`?

```
❌ NO → Las reglas NO están configuradas (ver GUIA_VISUAL)
✅ SÍ → Continúa a Verificación 3
```

---

## ✅ VERIFICACIÓN 3: Usuario Admin Existe

### En Firebase Console > Authentication > Users:
1. ¿Ves un usuario con email **dktoredev@gmail.com**?

```
❌ NO → Debes crear el usuario (ver GUIA_VISUAL Paso 6)
✅ SÍ → Continúa a Verificación 4
```

---

## ✅ VERIFICACIÓN 4: Variables .env Completas

### En VS Code, abre: `.env`
Verifica que tenga 6 variables:

```
VITE_FIREBASE_API_KEY=[no vacío]
VITE_FIREBASE_AUTH_DOMAIN=[no vacío]
VITE_FIREBASE_PROJECT_ID=[no vacío]
VITE_FIREBASE_STORAGE_BUCKET=[no vacío]
VITE_FIREBASE_MESSAGING_SENDER_ID=[no vacío]
VITE_FIREBASE_APP_ID=[no vacío]
```

```
❌ Alguna está vacía → Llénala desde Firebase Console
✅ Todas completas → Continúa a Verificación 5
```

---

## ✅ VERIFICACIÓN 5: Aplicación Reiniciada

### En VS Code Terminal:
1. ¿Está corriendo: `npm run dev`?
2. ¿Fue después de cambiar el `.env`?

```
❌ NO fue reiniciada → Ctrl+C y npm run dev nuevamente
✅ SÍ fue reiniciada → Continúa a Verificación 6
```

---

## ✅ VERIFICACIÓN 6: Puedo Acceder al Login

### En navegador:
1. Ve a: `http://localhost:5173/admin`
2. ¿Se carga la página del login?

```
❌ Error de página → Revisa consola (F12)
✅ Se carga → Continúa a Verificación 7
```

---

## ✅ VERIFICACIÓN 7: Login Funciona

### En navegador, intenta:
```
Email: dktoredev@gmail.com
Password: [Tu contraseña]
```

```
❌ "Invalid credentials" → Usuario no existe o contraseña mal
❌ "Missing permissions" → Reglas de Firestore no están bien
✅ Redirige a dashboard → Continúa a Verificación 8
```

---

## ✅ VERIFICACIÓN 8: Dashboard Carga

En `/dashboard`:
1. ¿Se carga la página?
2. ¿Ves el botón "+ Nuevo Producto"?
3. ¿Hay cartas de productos (aunque estén vacías)?

```
❌ Error → Revisa consola (F12) para ver el error
✅ Se carga todo → Continúa a Verificación 9
```

---

## ✅ VERIFICACIÓN 9: Puedo Crear Producto

### Intenta:
1. Haz clic en "+ Nuevo Producto"
2. Llena campos:
   - Nombre: Test
   - Categoría: Helados
   - Precio: 100
   - Stock: 1
   - Imagen: /images/test.jpg
3. Haz clic en "Crear Producto"

```
❌ Error "Missing permissions" → Reglas de Firestore mal
❌ Error "Firebase error" → Ver console exacto
✅ Muestra "Producto agregado" → ÉXITO ✅
```

---

## 📊 MATRIZ DE DIAGNOSIS

Marca donde está el problema:

```
□ No hay Firestore Database
□ Reglas de Firestore no publicadas
□ Usuario dktoredev@gmail.com no existe
□ Variables .env vacías
□ App no reiniciada
□ No puedo acceder al login
□ Login falla ("Invalid credentials")
□ Login falla ("Missing permissions")
□ Dashboard no carga
□ Crear producto falla ("Missing permissions")
□ Crear producto falla (otro error)
□ ¡TODO FUNCIONA! ✅
```

---

## 🔧 COMANDOS ÚTILES PARA DIAGNOSTICAR

### Ver errores en consola (navegador)
```
Presiona: F12
Pestaña: Console
Mira líneas rojas
```

### Ver logs del servidor (VS Code)
```
Terminal: npm run dev
Busca líneas rojas
Busca warnings
```

### Verificar que las variables estén bien
```bash
# En PowerShell
Write-Host $env:VITE_FIREBASE_API_KEY
```

### Limpiar caché del navegador
```
Ctrl+Shift+Delete
Selecciona: "All time"
Haz clic en "Clear data"
```

---

## 🎯 SOLUCIÓN RÁPIDA SI NADA FUNCIONA

### Paso 1: Limpiar todo
```bash
# Detener servidor
Ctrl+C

# Limpiar node_modules
rm -r node_modules

# Reinstalar
npm install

# Limpiar cache de npm
npm cache clean --force
```

### Paso 2: Verificar Firebase Console
1. ¿Proyecto existe?
2. ¿Authentication habilitado?
3. ¿Firestore creado?
4. ¿Reglas publicadas?
5. ¿Usuario creado?

### Paso 3: Verificar .env
1. ¿Tiene 6 variables?
2. ¿Ninguna está vacía?
3. ¿Son correctas?

### Paso 4: Reiniciar TODO
```bash
npm run dev
```

---

## 📝 INFORMACIÓN PARA COMPARTIR

Si pides ayuda, comparte:

```
1. ¿Qué error exacto ves?
   [Pega el error de la consola F12]

2. ¿En qué paso te atascas?
   [Ej: No puedo crear producto]

3. ¿Qué verificaste?
   [Ej: Firestore existe, reglas publicadas, usuario creado]

4. Screenshot del error
   [Foto de la consola o la pantalla]
```

---

## 🎓 RECUERDOS IMPORTANTES

💡 Las reglas deben estar **PUBLICADAS**, no solo guardadas
💡 El usuario debe tener el email **exacto**: dktoredev@gmail.com
💡 La app debe ser **reiniciada** después de cambiar .env
💡 Los errores de **consola** son tu mejor amigo (F12)

---

## ✅ CUANDO ESTÉ TODO OK

Deberías poder:

```
✅ Ir a /admin y hacer login
✅ Dashboard carga sin errores
✅ Crear producto sin errores
✅ Producto aparece en la lista
✅ Producto aparece en Firestore Console
✅ Producto se ve en Home (/)
```

---

**¡Listo! Ahora sabes qué revisar.** 🌸

Si necesitas más ayuda, comparte los datos de arriba.
