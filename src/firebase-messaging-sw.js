importScripts('https://www.gstatic.com/firebasejs/10.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.0.0/firebase-messaging-compat.js');

// Values must match src/environments/environment.ts — fill in after Firebase project is created.
firebase.initializeApp({
  apiKey: '',
  authDomain: '',
  projectId: '',
  messagingSenderId: '',
  appId: ''
});

const messaging = firebase.messaging();

// Handle background push messages (app minimised or tab not focused)
messaging.onBackgroundMessage(payload => {
  const title = payload.notification?.title || 'Inventory Alert';
  const body = payload.notification?.body || 'A product you are watching is back in stock.';
  self.registration.showNotification(title, {
    body,
    icon: '/favicon.ico'
  });
});
