console.log("AUTH JS LOADED");

import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

window.signup = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(res => console.log("Signup UID:", res.user.uid))
    .catch(err => alert(err.message));
};

window.login = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(res => console.log("Login UID:", res.user.uid))
    .catch(err => alert(err.message));
};

window.logout = () => signOut(auth);

onAuthStateChanged(auth, user => {
  if (user) {
    console.log("User logged in:", user.uid);
  } else {
    console.log("User logged out");
  }
});
