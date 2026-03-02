// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,addDoc,onSnapshot,
  deleteDoc,doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// config firebase
const firebaseConfig = {
  apiKey: "AIzaSyD0uPVDezxAFR5tD4c5WdVzmlqrurJcvdo",
  authDomain: "quote-assignment.firebaseapp.com",
  projectId: "quote-assignment",
  storageBucket: "quote-assignment.firebasestorage.app",
  messagingSenderId: "408913923159",
  appId: "1:408913923159:web:6a673f00f76b513d452712",
  measurementId: "G-DX2N3KX85H"
};


var app = initializeApp(firebaseConfig);
var db = getFirestore(app);


var quoteInput = document.getElementById("quoteInput");
var addBtn = document.getElementById("addBtn");
var quotesContainer = document.getElementById("quotesContainer");

// Collection reference
const quotesRef = collection(db, "quotes");


//   Add Quote

addBtn.addEventListener("click", async () => {
  var text = quoteInput.value.trim();
//   if (!text) return alert("Please enter a quote");

  try {
    await addDoc(quotesRef, {
      text: text,
      createdAt: new Date()
    });

    quoteInput.value = "";
  } catch (error) {
    console.log("Error adding quote:", error);
  }
});

//  Real-time Listener

onSnapshot(quotesRef, (snapshot) => {
  quotesContainer.innerHTML = "";

  snapshot.forEach((docItem) => {
    var data = docItem.data();

    var quoteCard = document.createElement("div");
    quoteCard.classList.add("quote-card");

    quoteCard.innerHTML = `
      <span>${data.text}</span>
      <button class="delete-btn">Delete</button>
    `;

    // Delete button 
    quoteCard.querySelector(".delete-btn").addEventListener("click", async () => {
      try {
        await deleteDoc(doc(db, "quotes", docItem.id));
      } catch (error) {
        console.error("Delete error:", error);
      }
    });

    quotesContainer.appendChild(quoteCard);
  });
});