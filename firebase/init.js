// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3MF4aDTEJdfUgTehRgXSXPKv7isJ-d5M",
  authDomain: "summarist-internship-d8dc2.firebaseapp.com",
  projectId: "summarist-internship-d8dc2",
  storageBucket: "summarist-internship-d8dc2.firebasestorage.app",
  messagingSenderId: "874778311546",
  appId: "1:874778311546:web:70833fc5554d7a9a3eb4c3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore(app);

export { app, auth, db };