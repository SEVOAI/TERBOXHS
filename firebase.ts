
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

// Data extracted from the user's provided image
const firebaseConfig = {
  apiKey: "AlzaSyDIXCy8uOGKX3KDUHKD2VjEd_4wAQISRLk",
  authDomain: "mido-43d87.firebaseapp.com",
  databaseURL: "https://mido-43d87-default-rtdb.firebaseio.com",
  projectId: "mido-43d87",
  storageBucket: "mido-43d87.appspot.com",
  messagingSenderId: "460437049259",
  appId: "1:460437049259:android:afe5cb3b9e1e97299accee"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const storage = getStorage(app);
