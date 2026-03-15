// Modular Firebase initialization (bundled via npm -> esbuild)
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyCWAZ5t34OAyEZ2ZXvFqcC5Kkgek3E7Cho",
  authDomain: "tracker-79175.firebaseapp.com",
  projectId: "tracker-79175",
  storageBucket: "tracker-79175.firebasestorage.app",
  messagingSenderId: "734599170480",
  appId: "1:734599170480:web:6ea1c77b157c95e8116e75",
  measurementId: "G-K9PYN5Z8QS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Try to initialize analytics if available (safe for non-browser environments)
try {
  if (typeof window !== 'undefined' && typeof getAnalytics === 'function') {
    try { getAnalytics(app); } catch (e) { /* ignore analytics errors */ }
  }
} catch (e) {
  // ignore
}

// Expose the app for other modules and for legacy code to access if needed
if (typeof window !== 'undefined') {
  window.firebaseApp = app;
}

export { app };
