// Firebase initialization (compat mode)
// Uses the provided web app config to initialize Firebase in the browser.
// Place this file after the Firebase SDK <script> tags in your HTML pages.

/* eslint-disable */
(function () {
  if (window.__firebaseInitialized) return;

  const firebaseConfig = {
    apiKey: "AIzaSyCWAZ5t34OAyEZ2ZXvFqcC5Kkgek3E7Cho",
    authDomain: "tracker-79175.firebaseapp.com",
    projectId: "tracker-79175",
    storageBucket: "tracker-79175.firebasestorage.app",
    messagingSenderId: "734599170480",
    appId: "1:734599170480:web:6ea1c77b157c95e8116e75",
    measurementId: "G-K9PYN5Z8QS"
  };

  try {
    if (window.firebase && typeof window.firebase.initializeApp === 'function') {
      window.firebase.initializeApp(firebaseConfig);
      try {
        if (window.firebase.analytics) window.firebase.analytics();
      } catch (e) {
        // analytics may not be available in some environments
      }
      window.__firebaseInitialized = true;
      console.log('Firebase initialized (compat)');
    } else {
      console.warn('Firebase SDK not loaded - include Firebase scripts before firebase-init.js');
    }
  } catch (err) {
    console.error('Failed to initialize Firebase:', err);
  }
})();
