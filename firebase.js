import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";


const firebaseConfig = {
  apiKey: "AIzaSyAFibwDUIPNaV_Jr9pzlLp_3fyt3COzWIk",
  authDomain: "smart-student-task-manag-4548a.firebaseapp.com",
  projectId: "smart-student-task-manag-4548a",
  storageBucket: "smart-student-task-manag-4548a.firebasestorage.app",
  messagingSenderId: "749648150584",
  appId: "1:749648150584:web:32a47961bda4bad738e6cd"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const database = getDatabase(app);

