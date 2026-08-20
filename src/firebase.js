import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDu80K4S7-SaVoJ9ruDjC48hWp6llvsUDE",
  authDomain: "urbanthreadsstore-250d2.firebaseapp.com",
  projectId: "urbanthreadsstore-250d2",
  storageBucket: "urbanthreadsstore-250d2.firebasestorage.app",
  messagingSenderId: "297104200556",
  appId: "1:297104200556:web:20200659df08e7afb59949",
  measurementId: "G-30WKJDN2VD"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);