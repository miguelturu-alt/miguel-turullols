# Spec Delta

## Purpose

Definir qué contenido de la web es editable, cómo se almacena, se valida y se publica, para que
el superadmin gestione textos e imágenes sin tocar código ni volver a desplegar.

## ADDED Requirements

### Requirement: Contenido editable de la home
El sistema SHALL servir desde el contenido guardado los textos del Hero, de las 6 tarjetas del mapa (autor, libros, personajes, noticias, curiosidades, contacto), los nombres de los puertos y el PDF de la caja de descarga.

#### Scenario: Cambio de un texto de la home
- **WHEN** el superadmin guarda un nuevo título del Hero
- **THEN** la home muestra ese título sin que se haya desplegado código

### Requirement: Secciones de la home fijas
La home MUST mantener las 6 secciones del mapa con sus ids, su orden y el lado de su tarjeta; el contenido editable SHALL NOT añadir, quitar ni reordenar secciones.

#### Scenario: Estructura tras editar
- **WHEN** se edita cualquier texto de una tarjeta
- **THEN** la home sigue mostrando las mismas 6 secciones en el mismo orden

### Requirement: Contenido editable de las páginas internas
El sistema SHALL servir desde el contenido guardado los textos de `/autor`, `/libros`, `/personajes` y `/noticias`, incluida la foto del autor con su texto alternativo.

#### Scenario: Cambio de la biografía
- **WHEN** el superadmin edita la biografía del autor
- **THEN** `/autor` muestra el texto nuevo

### Requirement: Colecciones con CRUD completo
El sistema SHALL permitir crear, ver, editar, borrar y reordenar mitologías, libros, personajes, noticias y curiosidades.

#### Scenario: Crear una noticia
- **WHEN** el superadmin crea una noticia publicada
- **THEN** aparece en `/noticias` y su página `/noticias/<slug>` existe

#### Scenario: Borrar un personaje
- **WHEN** el superadmin borra un personaje tras confirmarlo
- **THEN** deja de aparecer en `/personajes` y en la tarjeta de la home

#### Scenario: Slug repetido
- **WHEN** se guarda una noticia o una mitología con un slug que ya existe
- **THEN** el guardado se rechaza con un mensaje claro

### Requirement: Mitologías y libros
`/libros` SHALL listar las mitologías guardadas, enlazando a `/libros/<slug>` las disponibles y mostrando desactivadas las marcadas como "próximamente"; cada mitología SHALL mostrar sus libros publicados.

#### Scenario: Mitología próximamente
- **WHEN** una mitología tiene el estado "próximamente"
- **THEN** se muestra desactivada y sin enlace

#### Scenario: URL existente
- **WHEN** se visita `/libros/mitologia-griega`
- **THEN** la página sigue existiendo con el libro actual

### Requirement: Contenido inicial equivalente
Tras cargar los datos iniciales, el sitio MUST mostrar el mismo contenido y aspecto que antes de este cambio, y esa carga SHALL poder repetirse sin duplicar ni sobrescribir colecciones ya editadas.

#### Scenario: Primera carga
- **WHEN** se ejecuta la carga inicial sobre una base de datos vacía
- **THEN** todas las páginas muestran el contenido actual

#### Scenario: Carga repetida
- **WHEN** se ejecuta de nuevo con colecciones ya editadas
- **THEN** las colecciones con datos no se modifican

### Requirement: Valores por defecto
Si falta un bloque o un campo en el almacén, el sistema SHALL usar el valor inicial correspondiente en lugar de fallar.

#### Scenario: Campo ausente
- **WHEN** un bloque guardado no contiene un campo
- **THEN** la página se renderiza con el valor inicial de ese campo

### Requirement: Validación y saneado
Toda entrada MUST validarse en el servidor. El HTML de texto enriquecido SHALL limpiarse dejando solo párrafos, negrita, cursiva, títulos H2 y H3, listas, enlaces y saltos de línea, y las URLs solo pueden ser `https:` o rutas que empiecen por `/`.

#### Scenario: HTML peligroso
- **WHEN** un texto enriquecido incluye una etiqueta `script` o un enlace `javascript:`
- **THEN** se eliminan antes de guardar

### Requirement: Imágenes y PDFs subidos
El sistema SHALL permitir subir imágenes (JPEG, PNG, WebP, AVIF; hasta 8 MB) y PDFs (hasta 25 MB) y rechazar cualquier otro tipo o tamaño; al sustituir o borrar un archivo subido, el anterior SHALL eliminarse del almacén.

#### Scenario: Tipo no permitido
- **WHEN** se intenta subir un ejecutable
- **THEN** la subida se rechaza

#### Scenario: Cambio de portada
- **WHEN** el superadmin sustituye la portada de un libro
- **THEN** el libro muestra la nueva y la antigua subida se elimina

### Requirement: Imágenes del tema
El sistema SHALL permitir cambiar los mapas griego y nórdico, los barcos, los marcadores y las insignias del selector de tema, conservando por defecto las imágenes actuales.

#### Scenario: Mapa nórdico nuevo
- **WHEN** el superadmin sube un mapa nórdico
- **THEN** el modo oscuro de la home lo usa como fondo

### Requirement: Menú y footer editables
El sistema SHALL permitir editar el texto del logo, los enlaces del menú y los textos del footer.

#### Scenario: Nuevo enlace de menú
- **WHEN** el superadmin añade un enlace al menú
- **THEN** aparece en la cabecera de escritorio y de móvil

### Requirement: Publicación inmediata
Al guardar, las páginas públicas afectadas MUST mostrar el cambio en la siguiente visita sin redespliegue, y el contenido público SHALL servirse sin renderizado por petición.

#### Scenario: Cambio visible
- **WHEN** se guarda cualquier contenido
- **THEN** la siguiente visita a la página afectada ya lo muestra

### Requirement: Borradores
Las noticias y los libros no publicados SHALL NOT aparecer en las páginas públicas.

#### Scenario: Noticia sin publicar
- **WHEN** una noticia está sin publicar
- **THEN** no aparece en `/noticias` y su URL devuelve 404
