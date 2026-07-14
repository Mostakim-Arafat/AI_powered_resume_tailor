// Import the functions you need from the SDKs you need
import { initializeApp , getApps,getApp} from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import {getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAHmV2wxlYrI2l5T0vIfRAVe6EjxUYElPA",
  authDomain: "ai-resume-11781.firebaseapp.com",
  projectId: "ai-resume-11781",
  storageBucket: "ai-resume-11781.firebasestorage.app",
  messagingSenderId: "303857924654",
  appId: "1:303857924654:web:d04032d73ebe1069a6bdbf",
  measurementId: "G-H7HLCFJ01V"
};



// Initialize Firebase
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app)
// const analytics = getAnalytics(app);
const db = getFirestore(app)

