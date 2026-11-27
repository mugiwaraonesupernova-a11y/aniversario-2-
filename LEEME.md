# Puesta en marcha (todo gratis, sin tarjeta)

## 1. Firebase
1. Entra en https://console.firebase.google.com → **Crear proyecto** (sin Analytics).
2. **Configuración del proyecto → Tus apps → icono web `</>`** → registra la app y copia `firebaseConfig`.
3. Pega `apiKey`, `authDomain`, `projectId`, `messagingSenderId` y `appId` en el bloque CONFIGURACIÓN de `index.html` **y en `firebase-messaging-sw.js`**, y pon vuestros dos emails en `EMAILS`.
4. **Authentication → Método de acceso** → activa **Correo/contraseña**.
5. **Authentication → Usuarios → Añadir usuario**: crea uno para Ariadna y otro para Paquito (los mismos emails de `EMAILS`).
6. **Firestore Database → Crear base de datos** (modo producción, región `eur3` o `europe-west`).
7. En la pestaña **Reglas** pega el contenido de `firestore.rules` (con vuestros emails) y pulsa **Publicar**.
8. **Authentication → Configuración → Dominios autorizados** → añade `TUUSUARIO.github.io`.

No uses Cloud Storage (puede pedir plan de pago): las fotos van comprimidas dentro de Firestore, unos 100–300 KB cada una.

## 2. Publicar en GitHub Pages
1. Crea un repositorio **público** (por ejemplo `nuestro-ano`) y sube `index.html`.
2. **Settings → Pages → Branch: main / root → Save**.
3. Tu web estará en `https://TUUSUARIO.github.io/nuestro-ano/`.

El código es público, pero los recuerdos no: sin contraseña no se ve nada, y las reglas impiden leer o escribir a nadie más.

## 3. Pegatina NFC
Con la app NFC Tools: **Escribir → Añadir registro → URL** y acerca la pegatina al móvil.

## Notas
- Los emails quedan visibles en el código público. Si no quieres, usad alias (por ejemplo `ariadna.paquito+a@gmail.com`).
- Las reglas ya impiden subir antes de tiempo o en la semana del otro, aunque alguien toque el código.

## 4. Avisos al móvil (gratis)
Los sábados y domingos, a las 18–19 h (España), una tarea de GitHub mira si a alguien le toca la semana actual y no ha subido nada. En ese caso le manda un aviso. Cambia los textos y los días en `scripts/recordatorio.mjs`.

1. **Clave web push:** Firebase → Configuración del proyecto → **Cloud Messaging → Certificados web push → Generar par de claves**. Copia la clave en `VAPID` de `index.html`.
2. **Clave del servidor:** Configuración del proyecto → **Cuentas de servicio → Generar nueva clave privada** (baja un `.json`).
3. En GitHub: **Settings → Secrets and variables → Actions**
   - Pestaña *Secrets* → New secret: nombre `FIREBASE_SERVICE_ACCOUNT`, valor = todo el contenido del `.json`.
   - Pestaña *Variables* → New variable: `SITE_URL` = la dirección de vuestra web.
4. Sube estos archivos al repositorio. Para las carpetas ocultas usa **Add file → Create new file** y escribe la ruta completa como nombre: `.github/workflows/recordatorio.yml` y `scripts/recordatorio.mjs`.
5. Pega las reglas nuevas de `firestore.rules` (incluyen `tokens`).
6. Cada uno abre la web en su móvil, inicia sesión y toca **🔔 avisos**.
   - **iPhone:** primero Compartir → *Añadir a pantalla de inicio*, y abre la web desde ese icono. Si no, Safari no deja activar avisos.
   - **Android:** funciona desde Chrome.
7. Prueba: en GitHub → **Actions → Recordatorio semanal → Run workflow** y marca *prueba*. Os llegará un aviso a los dos.

Si GitHub avisa de que el workflow se ha desactivado por inactividad, vuelve a activarlo en la pestaña Actions.
