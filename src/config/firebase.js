import { initializeApp } from 'firebase/app';
import { initializeFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyD2iwKxq0SGgX7yacKc5OgnW3F7hRDT3Ck",
  authDomain: "lab-presupuesto.firebaseapp.com",
  projectId: "lab-presupuesto",
  storageBucket: "lab-presupuesto.firebasestorage.app",
  messagingSenderId: "251313034665",
  appId: "1:251313034665:web:b82e77ef2440051a7460b8"
};;

const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});