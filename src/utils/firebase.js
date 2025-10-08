// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCaycdjh2oNTPEx6hUDYQI8cUbIc1BVbDI",
  authDomain: "netflixgpt-69032.firebaseapp.com",
  projectId: "netflixgpt-69032",
  storageBucket: "netflixgpt-69032.firebasestorage.app",
  messagingSenderId: "142598482031",
  appId: "1:142598482031:web:b4914a9b034efce9c4059a",
  measurementId: "G-9F70X3H92G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();