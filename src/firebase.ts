import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, MessagePayload } from 'firebase/messaging';
import { environment } from './environments/environment';

const app = initializeApp(environment.firebase);
export const messaging = getMessaging(app);

// Asks the browser for an FCM token tied to this device, used to receive push notifications
export function requestPushToken(): Promise<string> {
  return getToken(messaging, { vapidKey: environment.firebase.vapidKey });
}

// Registers a callback for push messages that arrive while the tab is focused (foreground)
export function onForegroundMessage(callback: (payload: MessagePayload) => void): () => void {
  return onMessage(messaging, callback);
}
