if ("Notification" in window) {
  Notification.requestPermission();
}

import { auth, database } from "./firebase.js";
import { onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  ref,
  push,
  onValue,
  remove,
  update
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

/* DOM */
const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");

const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const reminderInput = document.getElementById("reminderTime");
const taskList = document.getElementById("taskList");
const darkModeToggle = document.getElementById("darkModeToggle");

let currentUserId = null;

/* AUTH STATE — SINGLE SOURCE OF TRUTH */
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUserId = user.uid;
    authSection.style.display = "none";
    appSection.style.display = "block";
    loadTasks();
  } else {
    currentUserId = null;
    authSection.style.display = "block";
    appSection.style.display = "none";
    taskList.innerHTML = "";
  }
});

/* ADD TASK */
addBtn.addEventListener("click", () => {
  if (!currentUserId) {
    alert("Please login first");
    return;
  }

  const text = taskInput.value.trim();
  if (!text) return;

  // push(ref(database, `tasks/${currentUserId}`), {
  //   text,
  //   priority: prioritySelect.value,
  //   reminder: reminderInput.value || "",
  //   completed: false
  // });
  push(ref(database, `tasks/${currentUserId}`), {
  text,
  priority: prioritySelect.value,
  reminder: reminderInput.value || "",
  completed: false
});

scheduleNotification(text, reminderInput.value);


  taskInput.value = "";
  reminderInput.value = "";
});


function loadTasks() {
  const taskRef = ref(database, `tasks/${currentUserId}`);

  onValue(taskRef, (snapshot) => {
    taskList.innerHTML = "";

    const allTasks = [];

    snapshot.forEach((child) => {
      const task = child.val();
      allTasks.push(task);
      renderTask(child.key, task);
    });

    updateProgress(allTasks);
  });
}


function scheduleNotification(taskText, reminderTime) {
  if (!reminderTime) return;

  const reminderDate = new Date(reminderTime);
  const now = new Date();
  const delay = reminderDate - now;

  if (delay > 0) {
    setTimeout(() => {
      new Notification("⏰ Task Reminder", {
        body: taskText
      });
    }, delay);
  }
}

function updateProgress(tasks) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  document.getElementById("progress-text").textContent =
    `${completed} / ${total} Completed`;

  const percent = total === 0 ? 0 : (completed / total) * 100;
  document.getElementById("progress-fill").style.width = percent + "%";
}


// function renderTask(id, task) {
//   const li = document.createElement("li");
//   li.className = task.priority;

//   const span = document.createElement("span");
//   span.textContent = task.text;

//   if (task.completed) {
//     span.classList.add("completed");
//   }

//   // 🔹 CLICK TO EDIT TASK
//   span.onclick = () => {
//     const newText = prompt("Edit task", task.text);
//     if (!newText || newText.trim() === "") return;

//     update(ref(database, `tasks/${currentUserId}/${id}`), {
//       text: newText.trim()
//     });
//   };

function renderTask(id, task) {
  const li = document.createElement("li");
  li.className = task.priority;

  /* CHECKBOX */
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  /* TASK TEXT */
  const span = document.createElement("span");
  span.textContent = task.text;

  if (task.completed) {
    span.classList.add("completed");
  }

  // checkbox.addEventListener("change", () => {
  //   update(ref(database, `tasks/${currentUserId}/${id}`), {
  //     completed: checkbox.checked
  //   });
  // });
  checkbox.addEventListener("change", () => {
  update(ref(db, `tasks/${userId}/${taskId}`), {
    completed: checkbox.checked
  });
});


  /* DELETE */
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = () => {
    remove(ref(database, `tasks/${currentUserId}/${id}`));
  };

  
  li.append(span, checkbox, deleteBtn);

  taskList.appendChild(li);
}
if (task.completed) {
  checkbox.checked = true;
  span.classList.add("completed");
}




  // 🔹 DELETE BUTTON
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = () => {
    remove(ref(database, `tasks/${currentUserId}/${id}`));
  };

  li.append(span, deleteBtn);
  taskList.appendChild(li);



/* DARK MODE */
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkModeToggle.textContent =
    document.body.classList.contains("dark-mode")
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";
});
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
  signOut(auth);
});
