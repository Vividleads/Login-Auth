// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, signInWithEmailAndPassword, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDmZQYSlWv2jIdfd6Q77qWK115CC8OonpA",
  authDomain: "login-auth-116c7.firebaseapp.com",
  projectId: "login-auth-116c7",
  storageBucket: "login-auth-116c7.firebasestorage.app",
  messagingSenderId: "882020405504",
  appId: "1:882020405504:web:3150cd2cd50301dfd3e3e5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// HANDLE GOOGLE LOGIN 
const handleGoogleLogin = async (setError) => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    console.log('Google Sign-In', result.user),
    setError('');
  } catch (err) {
     console.log(err);
     setError('Google Sign-in Failed')
  }
}

// HANDLE LOGIN WITH EMAIL AND PASSWORD 

const handleSubmit = async (e, setError) => {
  e.preventDefault();
  const email = e.target.email.value;
  const password = e.target.password.value;

  try {
    const userCred =  await signInWithEmailAndPassword(auth, email, password)
    console.log('user Signed In', userCred.user)
    setError('')
  } catch (err) {
    console.log(err)
    setError(' Invalid Email or Password')
  }
  e.traget.reset();
}

export{ auth, googleProvider, handleGoogleLogin, handleSubmit}
