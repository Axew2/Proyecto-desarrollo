## Entrega 3: Backend y API REST

## Integrantes:

Bastian Cisternas
Diago Zavalaga
Claudio Salinas

# Introducción

El backend de Regi Music está desarrollado con Node.js y Express. Utiliza MongoDB Atlas y Mongoose para guardar los datos, bcrypt para proteger las contraseñas y JWT para la autenticación.

### Instalación y ejecución

Requisitos: Node.js, npm y acceso a MongoDB Atlas.

Desde la carpeta principal del proyecto:

1. Entrar al backend: cd backend.
2. Instalar las dependencias: npm ci.  (O en su defecto se puede utilizar npm install, pero npm ci propone una instalación mas limpia).
3. Crear el archivo de backend/.env usando como referencia .env.example.
4. Configurar las variables de entorno.
5. Iniciar el servidor con npm start.

El backend se ejecuta en el puerto 3000. En local, la API queda disponible en http://localhost:3000/api.

### Variables de entorno

| Variable | Descripción |
| --- | --- |
| MONGODB_URI | Conexión a MongoDB Atlas. |
| JWT_SECRET | Clave para firmar y verificar los tokens. |
| PORT | Puerto del servidor. Por defecto, 3000. |

### Estructura del backend

- server.js: carga la configuración, conecta con MongoDB e inicia el servidor.
- app.js: configura Express y las rutas.
- rutas/: define los endpoints.
- Servicios/: contiene las validaciones y reglas del sistema.
- repositorios/: realiza las operaciones con MongoDB.
- modelos/: define los esquemas de Mongoose.
- middlewares/: incluye la verificación del token.
- errores/: contiene la clase de errores de la aplicación.

### Diagrama de arquitectura

```
   Usuario - Navegador (HTTPS: P443)
                  ↑↓
[               AWS EC2                      ]
[  (             Ngnx             )          ]
[     ↑↓                   ↑↓                ]
[  (Frontend)            (Solic. /api)       ]
[ (HTML, CSS,          (Node.js y Express)   ]
[ JS, Alpine.JS)             ↑↓              ]
[                       (   Rutas   )        ]
[                            ↑↓              ]
[                       ( Middleware,        ]
[                            JWT     )       ]
[                            ↑↓              ]
[                       ( Servicios  )       ]
[                            ↑↓              ]
[                       (   Repos.   )       ]
[                            ↑↓              ]
[                     (Modelos, Mongoose)    ]
                  ↑↓
              MongoDB Atlas
            ( Base de Datos )
```
### Autenticación

El registro guarda la contraseña como hash mediante bcrypt. Al iniciar sesión, se comprueban el correo y la contraseña y se entrega un token JWT. El token dura una hora.
Las rutas protegidas requieren el encabezado: Authorization: Bearer TOKEN_JWT
El usuario se identifica a partir del token. Las playlists y el historial se consultan según el usuario autenticado.

### Endpoints

En las tablas, las rutas marcadas con JWT requieren iniciar sesión y enviar el token.

#### Autenticación

| Método | Ruta | Datos principales | JWT |
| --- | --- | --- | --- |
| POST | /api/auth/registro | nombre, correo, password | No |
| POST | /api/auth/login | correo, password | No |

El registro responde con 201 si se crea el usuario. El inicio de sesión responde con el token y los datos públicos del usuario.

#### Playlists

| Método | Ruta | Datos principales | JWT |
| --- | --- | --- | --- |
| GET | /api/playlists | — | Sí |
| GET | /api/playlists/:id | — | Sí |
| POST | /api/playlists | titulo, canciones | Sí |
| PUT | /api/playlists/:id | titulo, canciones | Sí |
| PATCH | /api/playlists/:id | titulo o canciones | Sí |
| DELETE | /api/playlists/:id | — | Sí |

Las playlists pertenecen al usuario que las creó. no se pueden modificar ni eliminar playlists de otro usuario.

#### Historial

| Método | Ruta | Datos principales | JWT |
| --- | --- | --- | --- |
| GET | /api/historial | — | Sí |
| GET | /api/historial/:id | — | Sí |
| POST | /api/historial | cancionId, titulo, artista, album (opcional) | Sí |

El historial se guarda en MongoDB y cada usuario consulta sus propias reproducciones.

#### Artistas y canciones

| Método | Ruta | Datos principales | JWT |
| --- | --- | --- | --- |
| GET | /api/artistas | — | Sí |
| GET | /api/artistas/:id | — | Sí |
| POST | /api/artistas | datos del artista | Sí |
| PUT | /api/artistas/:id | datos del artista | Sí |
| PATCH | /api/artistas/:id | campos a modificar | Sí |
| DELETE | /api/artistas/:id | — | Sí |
| GET | /api/canciones | — | Sí |
| GET | /api/canciones/:id | — | Sí |
| POST | /api/canciones | datos de la canción | Sí |
| PUT | /api/canciones/:id | datos de la canción | Sí |
| PATCH | /api/canciones/:id | campos a modificar | Sí |
| DELETE | /api/canciones/:id | — | Sí |

### Respuestas de error

Los errores se devuelven en formato JSON, por ejemplo:

JSON: {"error":"Descripción del error"}

Códigos utilizados para representar errores y qué significan: 400 (datos inválidos), 401 (falta un token o no es válido), 403 (sin permiso), 404 (recurso no encontrado), 409 (dato duplicado) y 500 (error interno).

### Despliegue

La aplicación está desplegada en AWS EC2 con Ubuntu.

- URL: https://3.225.250.211/
- IP elástica: 3.225.250.211
- nginx sirve el frontend y envía las solicitudes /api/ al backend.
- Express se ejecuta en el puerto 3000.
- MongoDB Atlas almacena los datos.
- HTTPS está configurado con Certbot y Let's Encrypt.
- El backend se ejecuta mediante el servicio systemd regi-music.

La instancia pertenece a un laboratorio educativo de AWS. Si el laboratorio se detiene, puede ser necesario iniciarlo nuevamente para acceder a la aplicación.

### Pruebas realizadas

El 3 de diciembre de 2026 se actualizó el servidor desde la rama develop. Se instalaron las dependencias, se comprobó bcrypt y se reinició el servicio. Los registros confirmaron la conexión con MongoDB y el inicio del servidor.

También se comprobó que la página principal responde por HTTPS, que nginx comunica las solicitudes con Express y que la API rechaza las solicitudes protegidas cuando no se envía un token. Después de iniciar sesión, se pudo crear una cuenta de prueba, un artista y canciones desde la página. Además, se comprobó que los registros del historial permanecen después de reiniciar el backend.

### Cuenta de prueba para el profesor

- Nombre: Profe Condore
- Correo: profecondoreprueba@hotmail.com
- Contraseña: PruebaProfe
- ID: 6b11c526698fbb69034f7ab0

Para probar la aplicación, ingresar a [Regi Music](https://3.225.250.211/) e iniciar sesión con el correo y la contraseña indicados. Esta cuenta la creamos y la configuramos con artistas y canciones para su fácil entendimiento de la página.

### Video de presentación

[Enlace al video de la Entrega 3: .](https://drive.google.com/file/d/17wzQtK1tRIjdPExbGcNw4tgMXmT3eQjh/view?usp=sharing)
En el video presentado, se explica brevemente el funcionamiento de la página con lo solicitado de la entrega 3. Se mostró su funcionamiento con la cuenta entregada de pruebas al profesor (user: Profe Condore), un poco del CRUD básico también mencionado en la entrega 2, como se conecta a la API RESt y a MONGODB, y con que contaba la página (JWT, bcrypt, comunicación con API mediante solicitud HTTP, códigos de éxito y error: 200-401-403-404).
