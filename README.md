# 📚 BookVault — E-commerce Full Stack

Tienda de libros online construida con React, Node.js, Express, MongoDB y JWT.

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18, React Router v6, Bootstrap 5, Axios |
| Backend | Node.js, Express 4, JWT, bcryptjs, Helmet |
| Base de datos | MongoDB Atlas (colecciones: `users`, `products`) |
| Seguridad | JWT, bcrypt salt-12, Helmet, Rate limiting, express-validator |

---

## Estructura

```
bookvault/
├── backend/          # API REST (Express + MongoDB)
│   ├── src/
│   │   ├── config/db.js
│   │   ├── middleware/auth.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/User.js
│   │   ├── models/Product.js
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── seed.js       ← poblar BD con 16 libros
│   │   └── app.js
│   ├── .env.example
│   └── package.json
└── frontend/         # SPA React
    ├── src/
    │   ├── components/   Navbar, BookCard, ProtectedRoute
    │   ├── context/      AuthContext, CartContext
    │   ├── pages/        Home, Catalog, BookDetail, Cart, Login, Register, Profile
    │   ├── services/api.js
    │   └── App.jsx
    └── package.json
```

---

## ⚙️ Configuración de MongoDB Atlas

### 1. Crear cluster gratuito
1. Ve a https://www.mongodb.com/cloud/atlas y crea una cuenta
2. Create Cluster → **M0 Free** → elige región (ej. São Paulo)
3. Espera ~2 minutos

### 2. Crear usuario de base de datos
```
Atlas → Security → Database Access → Add New Database User
  Username: bookvault_admin
  Password: (genera una contraseña segura y GUÁRDALA)
  Role: Atlas admin
```

### 3. Whitelist de IP
```
Atlas → Security → Network Access → Add IP Address
  → "Allow access from anywhere" (0.0.0.0/0) para desarrollo
  → En producción: solo la IP de tu servidor
```

### 4. Obtener connection string
```
Atlas → Clusters → Connect → Drivers → Node.js 5.5+
Copia: mongodb+srv://bookvault_admin:<password>@cluster0.XXXXX.mongodb.net/
```

---

## 🚀 Instalación y ejecución

### Backend
```bash
cd backend
npm install

# Copiar y configurar variables de entorno
cp .env.example .env
# Editar .env: pegar MONGO_URI y cambiar JWT_SECRET

# Poblar la BD con 16 libros de ejemplo
npm run seed

# Iniciar servidor de desarrollo
npm run dev
# → http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm start
# → http://localhost:3000
```

---

## 🔗 Endpoints de la API

### Autenticación
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/auth/register | Crear cuenta |
| POST | /api/auth/login | Iniciar sesión → JWT |
| GET | /api/auth/me | Perfil propio (🔒) |

### Productos
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/products | Catálogo (búsqueda, filtros, paginación) |
| GET | /api/products/:id | Detalle de producto |
| POST | /api/products | Crear producto (🔒 admin) |
| PUT | /api/products/:id | Editar producto (🔒 admin) |
| DELETE | /api/products/:id | Eliminar producto (🔒 admin) |

### Carrito y perfil
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/users/cart | Ver carrito (🔒) |
| POST | /api/users/cart | Agregar al carrito (🔒) |
| POST | /api/users/cart/sync | Sincronizar carrito invitado (🔒) |
| PUT | /api/users/cart/:id | Actualizar cantidad (🔒) |
| DELETE | /api/users/cart/:id | Eliminar del carrito (🔒) |
| DELETE | /api/users/cart | Vaciar carrito (🔒) |
| PUT | /api/users/profile | Actualizar perfil (🔒) |

---

## 🔐 Medidas de seguridad

| Capa | Implementación |
|------|---------------|
| Contraseñas | bcrypt con 12 salt rounds |
| Tokens | JWT firmado, expira en 7 días |
| HTTP Headers | Helmet (XSS, HSTS, CSP, X-Frame-Options) |
| Rate limiting | 150 req/15min general · **10 intentos/15min en /auth** |
| Validación | express-validator en todos los inputs de auth |
| CORS | Solo acepta el origin del frontend |
| Body size | Limitado a 10KB (previene payload attacks) |
| NoSQL injection | Mongoose sanitiza automáticamente |
| Password | `select: false` — nunca se expone en queries |
| Roles | Middleware `adminOnly` en rutas de gestión |

---

## 🛒 Modo invitado

El carrito funciona **sin necesidad de cuenta**:

```
Invitado agrega libros
    ↓ guardado en localStorage
Inicia sesión o se registra
    ↓
CartContext detecta items locales
    ↓
POST /api/users/cart/sync → fusiona con BD
    ↓
localStorage se limpia — carrito queda en MongoDB
```

El carrito del invitado **nunca se pierde** al iniciar sesión.

---

## 📦 Crear usuario admin

Para hacer admin a un usuario, en MongoDB Atlas → Collections → bookvault → users, cambia manualmente el campo `role` de `"user"` a `"admin"`. O bien crea un script de seed de admin.

---

## 🌐 Deploy (opcional)

### Backend → Render
1. Sube `backend/` a GitHub
2. En Render: New Web Service → conecta el repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Agrega las variables de entorno del `.env`

### Frontend → Vercel
1. Sube `frontend/` a GitHub
2. En Vercel: Import Project → conecta el repo
3. Cambia en `frontend/src/services/api.js`:
   ```js
   baseURL: 'https://tu-backend.onrender.com/api'
   ```
4. Deploy automático en cada push
