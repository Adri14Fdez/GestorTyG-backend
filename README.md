# GestorTyG · backend

Código del servidor de **GestorTyG**, una app gratuita para llevar gastos, tareas, agenda y hábitos desde el móvil, la tablet y el ordenador. Corre en **Google Apps Script** sobre una hoja de cálculo de tu propio Google Drive: tus datos se quedan en tu cuenta y nadie más los ve.

Este repositorio es una copia pública que se actualiza sola cada vez que sale una versión nueva. No hace falta saber programar ni descargar nada: solo copiar y pegar.

## Qué hay aquí

| Archivo | Para qué sirve |
|---|---|
| `Código.gs` | Todo el backend: lee y guarda en tu hoja, prepara las pestañas la primera vez y responde a la app. |
| `appsscript.json` | El manifiesto: los permisos que pide el script: tu hoja, tu calendario (leerlo y guardar tus planes), tu correo y tus tareas de Google, y conectarse a Gemini si lo activas. Solo los usan las partes que enciendas. |

No lleva ningún token, clave ni URL. El token se crea en tu hoja la primera vez que conectas la app y se guarda en las propiedades de tu script. Para los avisos del banco se crea otro distinto, que no abre tus datos, y los dos se cambian desde **Ajustes → Conexión**.

## Instalarlo por primera vez

Sigue la guía **«Instala tu propio GestorTyG»** (`compartir.html` en la app que te han pasado). Son unos 10 minutos en un ordenador:

1. Crea una hoja de cálculo en blanco.
2. Abre **Extensiones → Apps Script** y, en Configuración del proyecto, marca «Mostrar el archivo de manifiesto».
3. Cambia `Código.gs` y `appsscript.json` enteros por los de aquí (abre cada archivo y usa **Copy raw file**).
4. **Implementar → Nueva implementación → Aplicación web**, con «Ejecutar como: Yo» y acceso para «Cualquier usuario».
5. Abre la app, pega la URL que acaba en `/exec` y el asistente hace el resto.

Conecta la app nada más publicar y no compartas esa URL: el primero que la conecta recibe el token.

## Actualizarlo

Cuando haya una versión nueva, la app te avisa en **Ajustes** y te enlaza a la guía «Actualizar el backend» (`actualizar.html`), de 2 minutos: copias los archivos de aquí, los pegas y publicas con **Implementar → Gestionar implementaciones → Editar → Nueva versión**.

No uses «Nueva implementación» al actualizar: te daría otra URL y tendrías que volver a conectar cada dispositivo.

## Coste

0 €. Apps Script y Google Sheets son gratis con una cuenta de Google, y la parte de IA (opcional) usa el plan gratuito de Gemini.
