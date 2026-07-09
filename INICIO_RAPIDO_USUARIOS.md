# ⚡ INICIO RÁPIDO: Panel de Usuarios (5 minutos)

## ✅ PASO 1: Actualizar Firestore Rules (2 minutos)

1. Abre: https://console.firebase.google.com
2. Selecciona tu proyecto
3. Ve a: **Firestore Database > Rules**
4. Selecciona todo (Ctrl+A)
5. Copia el contenido del archivo: `firestore.rules`
6. Pega en Firebase Console
7. Haz clic en **"Publish"** ⚠️ IMPORTANTE
8. Espera a que aparezca ✅ (green checkmark)

---

## ✅ PASO 2: Reiniciar Aplicación (1 minuto)

En VS Code Terminal:
```bash
# Detener servidor (si está corriendo)
Ctrl+C

# Reiniciar
npm run dev
```

---

## ✅ PASO 3: Acceder al Panel (2 minutos)

1. Abre navegador: http://localhost:5173/
2. Ve a: **Ir a /admin**
3. Haz login con: `dktoredev@gmail.com`
4. Deberías ver 2 tabs: **"Productos"** y **"Usuarios"**
5. Haz clic en tab **"Usuarios"**

---

## ✅ PASO 4: Crear Primer Usuario (Opcional)

1. Haz clic en **"+ Agregar Usuario"**
2. Completa formulario:
   ```
   Nombre:     Juan Pérez
   Email:      juan@ejemplo.com
   Contraseña: password123
   Rol:        Vendedor
   Teléfono:   (opcional)
   Dirección:  (opcional)
   ```
3. Haz clic en **"Crear Usuario"**
4. ¡Listo! Usuario aparece en la lista

---

## 🎉 ¡HECHO!

Ahora tienes el panel completo con:
- ✅ Crear usuarios
- ✅ Editar usuarios
- ✅ Cambiar roles
- ✅ Cambiar estado
- ✅ Eliminar usuarios
- ✅ Estadísticas

---

## 📖 PARA MÁS INFORMACIÓN

- **Configuración detallada**: GUIA_PANEL_USUARIOS.md
- **Referencia completa**: DOCUMENTACION_PANEL_USUARIOS.md
- **Resumen**: RESUMEN_PANEL_USUARIOS.md
- **Troubleshooting**: DIAGNOSTICO_PROBLEMA.md

---

## ⚠️ SI ALGO FALLA

### Error "Missing permissions"
```
✅ Verifica que hayas hecho PUBLISH (no solo guardar)
✅ Espera 5 segundos y recarga la página
✅ Verifica que el email sea: dktoredev@gmail.com
```

### No ves el tab "Usuarios"
```
✅ Verifica estar logueado como admin
✅ Recarga la página (Ctrl+Shift+R)
✅ Revisa consola (F12) para errores
```

### Ver errores detallados
```
Presiona: F12
Pestaña: Console
Busca líneas rojas
```

---

**¿Dudas?** Lee las guías documentadas. ¡Que disfrutes!

🌸
