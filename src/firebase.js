// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "SUA_API_KEY",
//   authDomain: "SEU_DOMAIN.firebaseapp.com",
//   projectId: "SEU_PROJECT_ID",
//   appId: "SUA_APP_ID",
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);

// export { auth };


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD_tRr8QYH37cr37WPA6rmd3hvROOid6IM",
  authDomain: "fintech-3441c.firebaseapp.com",
  projectId: "fintech-3441c",
  storageBucket: "fintech-3441c.firebasestorage.app",
  messagingSenderId: "640638263437",
  appId: "1:640638263437:web:4040c0ef90ad2344fac2c4",
  measurementId: "G-2JLW41X5BT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// const analytics = getAnalytics(app);
