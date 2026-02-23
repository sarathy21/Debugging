import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB7jWQKMF3dOOTCDqhnZq3-2ezmywuQWlM",
  authDomain: "debugging-quest.firebaseapp.com",
  projectId: "debugging-quest",
  storageBucket: "debugging-quest.firebasestorage.app",
  messagingSenderId: "921705001337",
  appId: "1:921705001337:web:9dca9f12bedfe67e2c7fa8",
  measurementId: "G-1C8X3ES9D9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default firebaseConfig;