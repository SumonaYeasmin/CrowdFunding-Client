// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCKLM9DWZqAhtirEiNsXrXMWCS5eFoTsW4",
  authDomain: "crowd-funding-aef80.firebaseapp.com",
  projectId: "crowd-funding-aef80",
  storageBucket: "crowd-funding-aef80.firebasestorage.app",
  messagingSenderId: "486003014886",
  appId: "1:486003014886:web:0716cdc23c556462c58f27",
  measurementId: "G-KDYR4BS8Z3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);