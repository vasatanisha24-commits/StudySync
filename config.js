// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyClemgpz4lo9CnhpWhubnzbOOz1IB_8fos",
  authDomain: "studysync-39364.firebaseapp.com",
  projectId: "studysync-39364",
  storageBucket: "studysync-39364.firebasestorage.app",
  messagingSenderId: "650253358689",
  appId: "1:650253358689:web:8a37bc53b8355649993c20",
  measurementId: "G-D6CVE94C2T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);