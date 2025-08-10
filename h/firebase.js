 const firebaseConfig = {
  apiKey: "AIzaSyCxCyZqcHTsbKpkZfFQVcEYE-SkBnFPF8Y",
  authDomain: "image-slider-4a1db.firebaseapp.com",
  projectId: "image-slider-4a1db",
  storageBucket: "image-slider-4a1db.firebasestorage.app",
  messagingSenderId: "519483598735",
  appId: "1:519483598735:web:79a87f82d5db2565fd4dfa"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Auth and Firestore references
const auth = firebase.auth();
const db = firebase.firestore();