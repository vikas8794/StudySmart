// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpvsIZ0-QYPC45ZaS4tMmxNct_96xhYPo",
  authDomain: "studysmart-65abd.firebaseapp.com",
  projectId: "studysmart-65abd",
  storageBucket: "studysmart-65abd.appspot.com",
  messagingSenderId: "119824163826",
  appId: "1:119824163826:web:b643407e657fd14ca0816b",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider, signInWithPopup, signOut };
