import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Firebase SDK imports
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCwBJ_gJu2V7K7w3F2ka2divFBvi76Raho",
  authDomain: "appchothuevaycuoiphan2.firebaseapp.com",
  projectId: "appchothuevaycuoiphan2",
  storageBucket: "appchothuevaycuoiphan2.appspot.com", // Sửa lại đúng domain storageBucket
  messagingSenderId: "478886766416",
  appId: "1:478886766416:web:ed8e149ce09721b62cae55",
  measurementId: "G-SGRSDWSEZP",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : undefined;
export const db = getFirestore(app);

export { app as firebaseApp, analytics as firebaseAnalytics };

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
