
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'


const firebaseConfig = {
    apiKey: "AIzaSyB_vGKgIwWqV3MdkIORvPQr6Ypklw_pxDE",
    authDomain: "reactlinks-6a37d.firebaseapp.com",
    projectId: "reactlinks-6a37d",
    storageBucket: "reactlinks-6a37d.firebasestorage.app",
    messagingSenderId: "785777562904",
    appId: "1:785777562904:web:07dbe98c1a737249523a6d",
    measurementId: "G-9ZS7SPCT3N"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db =getFirestore(app)

export { auth, db }
