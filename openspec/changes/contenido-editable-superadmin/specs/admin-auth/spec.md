# Spec Delta

## Purpose

Define cómo se identifica el superadmin de la web y cómo se protege el panel y toda operación de
escritura sobre el contenido, de forma que nadie más pueda modificarlo.

## ADDED Requirements

### Requirement: Inicio de sesión del superadmin
El sistema SHALL permitir iniciar sesión en `/admin/login` con email y contraseña, y SHALL mantener una sesión de 7 días en una cookie firmada, httpOnly y segura en producción.

#### Scenario: Credenciales correctas
- **WHEN** el superadmin envía su email y contraseña correctos
- **THEN** se crea la sesión y es redirigido a `/admin`

#### Scenario: Credenciales incorrectas
- **WHEN** se envían un email o una contraseña incorrectos
- **THEN** el sistema responde con un mensaje genérico que no revela cuál de los dos falló y no crea sesión

### Requirement: Límite de intentos de login
El sistema MUST bloquear el inicio de sesión desde una IP que acumule 5 intentos fallidos en 15 minutos.

#### Scenario: Sexto intento fallido
- **WHEN** una IP hace un sexto intento en menos de 15 minutos tras 5 fallos
- **THEN** el sistema rechaza el intento sin comprobar la contraseña e indica que debe esperar

### Requirement: Protección del panel
El sistema SHALL redirigir a `/admin/login` cualquier petición a `/admin/*`, salvo el propio login, que no tenga una sesión válida.

#### Scenario: Acceso sin sesión
- **WHEN** un visitante sin sesión abre `/admin/noticias`
- **THEN** es redirigido a `/admin/login`

### Requirement: Protección de las escrituras
Toda operación que cree, modifique o borre contenido, o que suba archivos, MUST comprobar la sesión en el servidor, con independencia de la interfaz que la invoque.

#### Scenario: Escritura sin sesión
- **WHEN** se invoca una acción de guardado o la ruta de subida sin sesión válida
- **THEN** la operación se rechaza y no cambia ningún dato

### Requirement: Cierre de sesión
El sistema SHALL permitir cerrar la sesión, eliminando sus cookies.

#### Scenario: Salir
- **WHEN** el superadmin pulsa "Salir"
- **THEN** sus cookies se borran y `/admin` vuelve a exigir login

### Requirement: Gestión de la cuenta
El sistema SHALL permitir al superadmin cambiar su contraseña desde `/admin/cuenta` indicando la actual, y SHALL permitir crear o actualizar el superadmin desde un script de línea de comandos.

#### Scenario: Cambio de contraseña
- **WHEN** el superadmin indica su contraseña actual correcta y una nueva válida
- **THEN** la contraseña se actualiza y la siguiente sesión exige la nueva

#### Scenario: Contraseña actual incorrecta
- **WHEN** la contraseña actual indicada no coincide
- **THEN** el cambio se rechaza y la contraseña no cambia
