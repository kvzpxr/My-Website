// Firebase web-app configuration (public client identifiers required by Firebase SDK).
export const firebaseConfig = {
  apiKey: "AIzaSyAWOlNy4nWAZyV6X5XxkAg090iAucueZuU",
  authDomain: "kvzpxr.firebaseapp.com",
  projectId: "kvzpxr",
  appId: "1:739709881031:web:8872c1fcc48a5d27174ce2"
};

// SHA-256 hex digest of the authorized owner's lowercased Google email address
// (avoids exposing personal email in plaintext while Firestore rules enforce write auth).
export const OWNER_EMAIL_SHA256 = "aeab754b8a4b6fcd9bb310457d72a10480902402484afbad7c2e2f7ad4c0e6fa";
