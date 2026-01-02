// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyD2euHjulZko-qcQzQxJcAv4FHWTtjzqv0',
  authDomain: 'ntu-etf2026.firebaseapp.com',
  projectId: 'ntu-etf2026',
  storageBucket: 'ntu-etf2026.firebasestorage.app',
  messagingSenderId: '21357424438',
  appId: '1:21357424438:web:57dd0394b2bcb47ea34d97',
  measurementId: 'G-FBGETJVL6Q',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = app; // 這是你的 Firebase 實例
export default app;
