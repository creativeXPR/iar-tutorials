import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDyiA-AvfOmUX8BTNRKVjpGO8veivKeSJc",
  authDomain: "c-xpr25.firebaseapp.com",
  projectId: "c-xpr25",
  storageBucket: "c-xpr25.firebasestorage.app",
  messagingSenderId: "560670758532",
  appId: "1:560670758532:web:9dcd2beaa06ae9833614d1",
  measurementId: "G-0VKPBP575Q",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

isSupported().then((supported) => {
  if (supported) getAnalytics(app);
});
