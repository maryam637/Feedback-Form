import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB_wH6SiTiPExgaD6o9ThHIARDR2IJ0Dvg",
  authDomain: "form-bcb9b.firebaseapp.com",
  projectId: "form-bcb9b",
  storageBucket: "form-bcb9b.firebasestorage.app",
  messagingSenderId: "373018555320",
  appId: "1:373018555320:web:df6592eb0e0ade6ffd954d",
  measurementId: "G-3W6YJF1FMV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);
// DOM elements
const feedbackForm = document.getElementById("feedbackForm");
// Submit form


feedbackForm.addEventListener('submit', (e) => {
  e.preventDefault();


  const name = document.getElementById('name').value;
  const fname = document.getElementById('fname').value;
  const gender = document.getElementById('female').checked ? document.getElementById('female').value : document.getElementById('male').value;
  const date = document.getElementById('date').value;
  const email = document.getElementById('email').value;
  const rating = document.getElementById('rating').value;
  const message = document.getElementById('message').value;


  push(ref(db, 'feedback'), {
    name,
    fname,
    gender,
    date,
    email,
    rating,
    message
  })
    .then(() => {
      alert('Thanks for your feedback!');
      feedbackForm.reset();
    })
    .catch((error) => {
      alert("Error submitting feedback: " + error.message);
    });
});
