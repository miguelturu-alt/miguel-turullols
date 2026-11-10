# Spec Delta

## Purpose

Definir cómo edita el superadmin: un modo edición sobre la web real y un panel `/admin`, con los
mismos formularios, sin romper la navegación del mapa interactivo ni afectar a los visitantes.

## ADDED Requirements

### Requirement: Modo edición solo para el superadmin
La web SHALL mostrar la barra de edición y los lápices únicamente cuando haya una sesión de superadmin válida, y los visitantes MUST ver la web sin ningún elemento de edición.

#### Scenario: Visitante
- **WHEN** un visitante sin sesión abre la home
- **THEN** no ve barra de edición ni lápices y no se hace ninguna consulta de sesión

#### Scenario: Superadmin con el modo activo
- **WHEN** el superadmin activa "Modo edición"
- **THEN** cada bloque editable muestra un lápiz

### Requirement: Edición en panel lateral
Al pulsar un lápiz, el sistema SHALL abrir un panel lateral con el formulario del bloque; en móvil el panel SHALL ocupar toda la pantalla y, con `prefers-reduced-motion`, SHALL abrirse sin animación.

#### Scenario: Guardar un bloque
- **WHEN** el superadmin guarda el formulario
- **THEN** el panel se cierra, la web muestra el cambio y aparece un aviso de éxito

#### Scenario: Cierre con cambios
- **WHEN** intenta cerrar el panel con cambios sin guardar
- **THEN** se le pide confirmación

### Requirement: Colecciones en la web real
Con el modo edición activo, las listas de la web SHALL ofrecer añadir elementos y editar, borrar (con confirmación) y reordenar cada uno.

#### Scenario: Añadir un personaje
- **WHEN** pulsa "Añadir" en la lista de personajes y guarda el formulario
- **THEN** el personaje aparece en la lista

### Requirement: Panel de administración
El sistema SHALL ofrecer `/admin` con acceso a los bloques de contenido y a la gestión de noticias, libros, mitologías, personajes y curiosidades, con los mismos formularios que el modo edición, y sus páginas MUST excluirse de los buscadores.

#### Scenario: Gestionar curiosidades
- **WHEN** el superadmin abre `/admin/curiosidades`
- **THEN** ve todas, con opción de crear, editar, borrar y reordenar

### Requirement: Subida de archivos desde los formularios
Los campos de imagen y PDF SHALL permitir subir un archivo, mostrar su vista previa y pedir el texto alternativo de las imágenes.

#### Scenario: Subir una portada
- **WHEN** elige una imagen válida en el campo de portada
- **THEN** se sube, se muestra su vista previa y queda lista para guardar

### Requirement: Compatibilidad con el mapa interactivo
El modo edición MUST conservar el comportamiento del mapa: saltos entre puertos con rueda, gesto táctil y flechas, prioridad al scroll interno de la tarjeta, la secuencia fade-out, viaje del barco y fade-in, puertos clicables y botones anterior y siguiente. Mientras el panel de edición esté abierto, o el evento venga de un elemento de edición o de un campo de texto, el mapa SHALL NOT interpretarlo como navegación.

#### Scenario: Escribir en el panel
- **WHEN** el superadmin hace scroll con la rueda o pulsa flechas dentro del panel de edición
- **THEN** el mapa no cambia de puerto

#### Scenario: Navegación normal
- **WHEN** el panel está cerrado y se hace scroll al final de una tarjeta
- **THEN** el barco viaja al siguiente puerto como antes

### Requirement: Sin impacto para los visitantes
Las herramientas de edición MUST NOT cargarse para los visitantes sin sesión ni cambiar el aspecto o el comportamiento de la web pública.

#### Scenario: Peso de la página
- **WHEN** un visitante carga la home
- **THEN** no se descarga el editor de texto enriquecido
