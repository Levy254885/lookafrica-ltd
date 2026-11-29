/**
 * Firebase integration for LOOK AFRICA GROUP LIMITED.
 *
 * No credentials are hardcoded. Every value comes from VITE_FIREBASE_* environment
 * variables (copy .env.example to .env.local, and add the same values in Vercel).
 * These are Firebase *web app* identifiers, not secrets. Real access control is
 * enforced by Firestore Security Rules (firestore.rules) and, optionally, App Check.
 * Images and media are stored in Cloudinary, not Firebase Storage.
 */

import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaV3Provider, type AppCheck } from "firebase/app-check";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const env = import.meta.env;

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY ?? "",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: env.VITE_FIREBASE_PROJECT_ID ?? "",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: env.VITE_FIREBASE_APP_ID ?? "",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

let _app: FirebaseApp | null = null;
export function getFirebaseApp(): FirebaseApp {
  if (_app) return _app;
  if (!isFirebaseConfigured) {
    throw new Error("Firebase is not configured: set the VITE_FIREBASE_* environment variables.");
  }
  _app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return _app;
}

let _appCheck: AppCheck | null = null;
export function getFirebaseAppCheck(): AppCheck | null {
  if (typeof window === "undefined") return null;
  if (_appCheck) return _appCheck;
  const siteKey = env.VITE_FIREBASE_APPCHECK_SITE_KEY;
  if (!siteKey) return null;

  _appCheck = initializeAppCheck(getFirebaseApp(), {
    provider: new ReCaptchaV3Provider(siteKey),
    isTokenAutoRefreshEnabled: true,
  });

  return _appCheck;
}

export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}

export function getFirebaseDb(): Firestore {
  getFirebaseAppCheck();
  return getFirestore(getFirebaseApp());
}
