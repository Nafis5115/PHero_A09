// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfI_FzViz5NiHnd_mJA5rauCH6kELahO4",
  authDomain: "skill-swap-c73a0.firebaseapp.com",
  projectId: "skill-swap-c73a0",
  storageBucket: "skill-swap-c73a0.firebasestorage.app",
  messagingSenderId: "848167943010",
  appId: "1:848167943010:web:27b9784611001b7dd10a3b",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
