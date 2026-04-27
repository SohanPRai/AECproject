import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDKrP8BNctWbT4Cxuq-BVyAVvYnXNrzCxU",
  authDomain: "aecproject-4d3aa.firebaseapp.com",
  projectId: "aecproject-4d3aa",
  storageBucket: "aecproject-4d3aa.appspot.com",
  messagingSenderId: "524289487915",
  appId: "1:524289487915:web:4699286e1dc3948b04666e"
};

console.log("Firebase config loaded successfully. API Key present:", !!firebaseConfig.apiKey);

// Initialize Firebase only once
const app = initializeApp(firebaseConfig);

// Properly export auth and db
export const auth = getAuth(app);
export const db = getFirestore(app);
