

  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
 
  

 
  const firebaseConfig = {
    apiKey: "AIzaSyAvn_DL8ibmvJ6tH5uHrDo9LNqoCGzAdY0",
    authDomain: "clone-5147c.firebaseapp.com",
    projectId: "clone-5147c",
    storageBucket: "clone-5147c.firebasestorage.app",
    messagingSenderId: "39051403381",
    appId: "1:39051403381:web:accd053a9fc274a5c6183c",
    measurementId: "G-TYREG95W3H"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export default app;
