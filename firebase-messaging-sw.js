// Recibe los avisos cuando la web está cerrada. Pega aquí la MISMA configuración que en index.html.
importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
);
firebase.initializeApp({
  apiKey: "AIzaSyCPDidEDgv1ow-WcBMreCXEQjjBbXacbfo",
  authDomain: "nuestro-ano.firebaseapp.com",
  projectId: "nuestro-ano",
  messagingSenderId: "838067903357",
  appId: "1:838067903357:web:7d61bc901d53eb7db68a14"
});
firebase.messaging();
