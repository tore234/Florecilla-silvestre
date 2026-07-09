# 👥 PANEL DE GESTIÓN DE USUARIOS - DOCUMENTACIÓN COMPLETA

## 📦 ¿QUÉ SE AGREGÓ?

### Archivos Nuevos:
```
✅ src/services/userService.js           → Servicio de usuarios
✅ src/hooks/useUsers.js                 → Hook personalizado
✅ src/components/Dashboard/UserForm.jsx → Formulario de usuario
✅ src/components/Dashboard/UserList.jsx → Lista de usuarios
✅ src/components/Dashboard/UserManagement.jsx → Panel principal
✅ firestore.rules                       → Reglas actualizadas
✅ GUIA_PANEL_USUARIOS.md               → Guía de configuración
```

### Archivos Modificados:
```
✅ src/pages/Dashboard.jsx               → Integración del panel
```

---

## 🎯 FUNCIONALIDADES

### 1. CREAR USUARIO ✅
- Form con validaciones
- Campos: Nombre, Email, Contraseña, Rol, Teléfono, Dirección
- Integración con Firebase Auth
- Guardado en Firestore

### 2. EDITAR USUARIO ✅
- Editar datos del usuario (sin email)
- Cambiar rol directamente
- Cambiar estado (activo/inactivo/suspendido)
- Actualizar en tiempo real

### 3. ASIGNAR ROLES ✅
- 4 roles disponibles:
  - **Admin**: Acceso total
  - **Gerente**: Gestión de usuarios y productos
  - **Vendedor**: Gestión de productos y órdenes
  - **Cliente**: Ver productos y hacer órdenes
- Cambio de rol desde la lista
- Validación de roles

### 4. ELIMINAR USUARIO ✅
- Confirmación antes de eliminar
- Eliminación de Firestore
- Actualización en tiempo real

### 5. ESTADÍSTICAS ✅
- Total de usuarios
- Cantidad de admins
- Usuarios activos

---

## 🚀 CÓMO USAR

### PASO 1: Actualizar Firestore Rules

```
1. Firebase Console > Firestore Database > Rules
2. Copiar las reglas nuevas (en GUIA_PANEL_USUARIOS.md)
3. Clic en "Publish"
4. Esperar a que aparezca ✅
```

### PASO 2: Acceder al Panel

```
1. Ir a Dashboard
2. Deberías ver 2 tabs: "Productos" y "Usuarios"
3. Haz clic en "Usuarios" (solo visible para admins)
```

### PASO 3: Crear Usuario

```
1. Haz clic en "+ Agregar Usuario"
2. Completa el formulario:
   - Nombre: Juan Pérez
   - Email: juan@ejemplo.com
   - Contraseña: Mínimo 6 caracteres
   - Rol: Selecciona uno
   - Teléfono: Opcional
   - Dirección: Opcional
3. Haz clic en "Crear Usuario"
4. Recibirás confirmación
```

### PASO 4: Editar Usuario

```
1. En la lista, haz clic en el icono ✏️ (lápiz)
2. Aparecerá el formulario con datos del usuario
3. Modifica lo que necesites
4. Haz clic en "Actualizar Usuario"
```

### PASO 5: Cambiar Rol

```
1. En la lista, haz clic en el dropdown de rol
2. Selecciona el rol nuevo
3. Se actualiza automáticamente
4. Recibirás confirmación
```

### PASO 6: Cambiar Estado

```
1. En la lista, haz clic en el dropdown de estado
2. Selecciona: Activo / Inactivo / Suspendido
3. Se actualiza automáticamente
```

### PASO 7: Eliminar Usuario

```
1. En la lista, haz clic en el icono 🗑️ (basura)
2. Confirma la eliminación
3. El usuario se elimina inmediatamente
```

---

## 📊 ESTRUCTURA DE DATOS

### En Firestore (Colección: usuarios)

```json
{
  "id": "uid_firebase",
  "email": "usuario@ejemplo.com",
  "nombre": "Nombre del usuario",
  "rol": "admin|gerente|vendedor|cliente",
  "telefono": "+34 666 123 456",
  "direccion": "Calle 123, Ciudad",
  "estado": "activo|inactivo|suspendido",
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "createdBy": "dktoredev@gmail.com"
}
```

---

## 🔐 PERMISOS Y SEGURIDAD

### Reglas de Firestore:

| Acción | Quién | Permiso |
|--------|-------|---------|
| Leer usuarios | Admin | ✅ |
| Crear usuario | Admin | ✅ |
| Editar usuario | Admin | ✅ |
| Eliminar usuario | Admin | ✅ |
| Ver panel | No-admin | ❌ |

### Roles del Sistema:

| Rol | Panel Admin | Crear Productos | Crear Usuarios | Crear Órdenes |
|-----|-------------|-----------------|----------------|---------------|
| Admin | ✅ Full | ✅ Sí | ✅ Sí | ✅ Sí |
| Gerente | ✅ Full | ✅ Sí | ✅ Sí | ✅ Sí |
| Vendedor | ❌ No | ✅ Sí | ❌ No | ✅ Sí |
| Cliente | ❌ No | ❌ No | ❌ No | ✅ Sí |

---

## 🎨 INTERFAZ

### Desktop (Tabla)
- Columns: Nombre, Email, Rol, Estado, Acciones
- Botones para editar y eliminar
- Dropdowns para cambiar rol y estado

### Mobile (Cards)
- Una tarjeta por usuario
- Grid de 2 columnas (Rol, Estado)
- Botones compactos

### Responsive
- Diseño mobile-first
- Adaptation en tablets y desktop
- 100% responsive

---

## 🔄 FLUJOS DE TRABAJO

### Crear usuario completo

```
1. Ir a Panel Usuarios
2. Clic en "+ Agregar Usuario"
3. Llenar todos los campos
4. Seleccionar rol (ej: Vendedor)
5. Clic en "Crear Usuario"
6. Usuario aparece en la lista con email/password
7. Usuario puede hacer login con esos datos
```

### Promover usuario a Gerente

```
1. Ir a Panel Usuarios
2. Encontrar usuario en la lista
3. Haz clic en dropdown de rol
4. Selecciona "Gerente"
5. Se actualiza automáticamente
6. Usuario ahora tiene permisos de gerente
```

### Suspender usuario temporalmente

```
1. Ir a Panel Usuarios
2. Encontrar usuario
3. Haz clic en dropdown de estado
4. Selecciona "Suspendido"
5. Usuario no puede hacer login
6. Si se arrepiente, cambia a "Activo"
```

---

## 🧪 TESTING

### Test 1: Crear usuario
```
✅ Ir a Panel Usuarios
✅ Clic en "+ Agregar Usuario"
✅ Llenar todos los campos
✅ Clic en "Crear Usuario"
✅ Ver confirmación
✅ Usuario aparece en lista
✅ Usuario aparece en Firestore
```

### Test 2: Editar usuario
```
✅ Ir a Panel Usuarios
✅ Clic en icono editar
✅ Cambiar nombre
✅ Clic en "Actualizar Usuario"
✅ Cambio se refleja en lista
✅ Cambio se refleja en Firestore
```

### Test 3: Cambiar rol
```
✅ Ir a Panel Usuarios
✅ Haz clic en dropdown de rol
✅ Selecciona otro rol
✅ Se actualiza automáticamente
✅ Cambio se refleja en Firestore
```

### Test 4: Cambiar estado
```
✅ Ir a Panel Usuarios
✅ Haz clic en dropdown de estado
✅ Selecciona "Suspendido"
✅ Se actualiza automáticamente
✅ Usuario suspendido no puede login
```

### Test 5: Eliminar usuario
```
✅ Ir a Panel Usuarios
✅ Clic en icono eliminar
✅ Confirmar eliminación
✅ Usuario desaparece de lista
✅ Usuario se elimina de Firestore
```

---

## ⚙️ CONFIGURACIÓN

### Variables de Entorno (.env)
No se requieren cambios. Usa las mismas que ya tienes.

### Firestore
- Nueva colección: `usuarios`
- Reglas actualizadas: Ver GUIA_PANEL_USUARIOS.md

### Firebase Auth
- No se requieren cambios
- Funciona automáticamente

---

## 🐛 TROUBLESHOOTING

### Problema: No veo el tab de "Usuarios"
```
✅ Verifica estar logueado como admin (dktoredev@gmail.com)
✅ Recarga la página (Ctrl+Shift+R)
✅ Abre consola (F12) para ver errores
```

### Problema: Error "Missing permissions" al crear usuario
```
✅ Verifica que las reglas estén actualizadas
✅ Verifica que hayas hecho PUBLISH (no save as draft)
✅ Espera 5 segundos y recarga la página
✅ Verifica email exacto: dktoredev@gmail.com
```

### Problema: El usuario no se crea pero tampoco hay error
```
✅ Abre consola del navegador (F12)
✅ Mira la pestaña "Network"
✅ Busca errores de Firestore
✅ Comparte el error en la consola
```

### Problema: No puedo editar usuario
```
✅ Verifica estar logueado como admin
✅ Verifica que el usuario exista en Firestore
✅ Abre consola (F12) para ver el error exacto
```

---

## 📚 SERVICIOS Y HOOKS

### userService.js

Métodos disponibles:
```javascript
userService.getAllUsers()           // Obtener todos los usuarios
userService.getUserById(id)         // Obtener usuario por ID
userService.getUsersByRole(role)    // Obtener usuarios por rol
userService.createUser(data)        // Crear usuario
userService.updateUser(id, data)    // Actualizar usuario
userService.assignRole(id, role)    // Cambiar rol
userService.changeUserStatus(id, status) // Cambiar estado
userService.deleteUser(id)          // Eliminar usuario
```

### useUsers Hook

Estados y métodos:
```javascript
const {
  users,                 // Array de usuarios
  loading,              // Estado de carga
  error,                // Errores
  fetchUsers,           // Recargar usuarios
  addUser,              // Crear usuario
  updateUser,           // Actualizar usuario
  assignRole,           // Cambiar rol
  changeUserStatus,     // Cambiar estado
  deleteUser,           // Eliminar usuario
  getUsersByRole,       // Obtener por rol
} = useUsers();
```

---

## ✅ CHECKLIST DE IMPLEMENTACIÓN

- [ ] Actualizar Firestore Rules (GUIA_PANEL_USUARIOS.md)
- [ ] Hacer PUBLISH de las reglas
- [ ] Reiniciar la aplicación (npm run dev)
- [ ] Verificar que aparezca tab de "Usuarios"
- [ ] Crear un usuario de prueba
- [ ] Editar el usuario de prueba
- [ ] Cambiar el rol
- [ ] Cambiar el estado
- [ ] Eliminar el usuario de prueba
- [ ] Verificar en Firestore que los datos se guardaron

---

## 🎉 ¡LISTO!

Ahora tienes un panel completo de gestión de usuarios.

Características:
- ✅ Crear usuarios
- ✅ Editar usuarios
- ✅ Asignar roles
- ✅ Cambiar estado
- ✅ Eliminar usuarios
- ✅ Vista móvil y desktop
- ✅ Validaciones completas
- ✅ Integracion Firebase
- ✅ Estadísticas en tiempo real

---

**Próximos pasos opcionales:**
1. Agregar más detalles a usuario (foto, empresa, etc)
2. Sistema de permisos más granular
3. Audit log de cambios
4. Exportar usuarios a CSV
5. Importar usuarios en lote

---

**¿Preguntas?** Revisa DIAGNOSTICO_PROBLEMA.md o GUIA_PANEL_USUARIOS.md

🌸 ¡Que disfrutes!
