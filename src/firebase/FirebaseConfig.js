import {initializeApp} from "firebase/app"
import {getFirestore} from "firebase/firestore"
import {getAuth} from "firebase/auth"

const firebaseConfig = {
    apiKey: "AIzaSyCL-rdNjGdkO8Og8Ph6V9PbqH-W0eozY0s",
    authDomain: "findhouse-bf431.firebaseapp.com",
    projectId: "findhouse-bf431",
    storageBucket: "findhouse-bf431.firebasestorage.app",
    messagingSenderId: "553730163704",
    appId: "1:553730163704:web:c66ae3bb911380c91fcc0d",
    measurementId: "G-5DFD1JMP9C"
  };


const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)

