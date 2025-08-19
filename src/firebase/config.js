// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBXE3QyZfWBttWeDYWqF8dgQl8xdjTDCaM",
  authDomain: "my-first-76dba.firebaseapp.com",
  projectId: "my-first-76dba",
  storageBucket: "my-first-76dba.firebasestorage.app",
  messagingSenderId: "1070924668539",
  appId: "1:1070924668539:web:c0fda1ef85ba0f03814cde",
  measurementId: "G-B1SFJB7DPK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export const auth = getAuth(app);