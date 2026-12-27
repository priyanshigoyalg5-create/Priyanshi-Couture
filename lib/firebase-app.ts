import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { DEMO_MODE } from './backend/mode';

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/** The single Firebase app instance (no Firestore / Auth attached here). Not created in demo mode. */
export const app: FirebaseApp = DEMO_MODE
  ? ({ name: '[demo]', options: {} } as FirebaseApp)
  : !getApps().length
    ? initializeApp(firebaseConfig)
    : getApp();
