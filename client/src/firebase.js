// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  // apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  // authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  // projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  // storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  // messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  // appId: import.meta.env.VITE_FIREBASE_API_ID,
  // measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID


  //new 
  apiKey: "AIzaSyABHzhc3OcJousYhZVrMvfvoC5CJY6UqII",
  authDomain: "prepedge-ai-f6a0c.firebaseapp.com",
  projectId: "prepedge-ai-f6a0c",
  storageBucket: "prepedge-ai-f6a0c.firebasestorage.app",
  messagingSenderId: "854894998233",
  appId: "1:854894998233:web:61a4950b05ef96bc4904c8",
  measurementId: "G-3SYDQPER2K"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.error("Persistence error:", error);
});

export { auth, googleProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile };
