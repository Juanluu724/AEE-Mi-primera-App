# API REST Node + Sequelize (MVC + AutoCRUD)

## Instalación
1. Clona el repo base del profesor.
2. Ejecuta `npm install`.
3. Configura tu `.env` (ver abajo).

## Configuración
Crea un archivo `.env` en la raíz:
```
DB_NAME=api_rest_db
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_DIALECT=mysql
PORT=3000
```

## Arranque del servidor
```
npm run dev   # recarga con nodemon
# o
npm start
```

## Ejecutar el AutoCRUD
```
node autocrud.js
```
Genera/actualiza automáticamente:
- `routes/*Routes.js`
- `services/*Service.js`
- `controllers/base/*BaseController.js`
- (solo crea una vez) `controllers/*Controller.js` para no pisar tu lógica personalizada.

## Añadir un modelo nuevo (prueba en clase)
1. Crea `models/miModelo.js` con `export const MiModelo = sequelize.define(...)`.
2. Ejecuta `node autocrud.js`.
3. Levanta el servidor y prueba los endpoints sin tocar nada más.

## Endpoints de ejemplo
Productos:
- `GET /productos`
- `GET /productos/:id`
- `POST /productos`
- `PUT /productos/:id`
- `DELETE /productos/:id`

Log:
- `GET /log`
- `GET /log/:id`
- `POST /log`
- `PUT /log/:id`
- `DELETE /log/:id`
