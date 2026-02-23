// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB7jWQKMF3dOOTCDqhnZq3-2ezmywuQWlM",
  authDomain: "debugging-quest.firebaseapp.com",
  projectId: "debugging-quest",
  storageBucket: "debugging-quest.firebasestorage.app",
  messagingSenderId: "921705001337",
  appId: "1:921705001337:web:9dca9f12bedfe67e2c7fa8",
  measurementId: "G-1C8X3ES9D9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);