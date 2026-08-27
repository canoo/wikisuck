/**
 * WikiSuck - Firebase Cloud Sync & Authentication Module
 * Supports Google Auth, Anonymous Guest Mode, Firestore Community Upvotes & Suggestions
 * Gracefully falls back to LocalStorage when offline or unconfigured.
 */

import { initializeApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInAnonymously, 
  signOut as fbSignOut,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  updateDoc, 
  increment,
  query,
  orderBy
} from 'firebase/firestore';

// Default / Editable Firebase Configuration:
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

let app = null;
let auth = null;
let db = null;
let googleProvider = null;
let isFirebaseConfigured = false;

// Attempt Firebase initialization
try {
  if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
    isFirebaseConfigured = true;
  }
} catch (err) {
  console.warn("WikiSuck: Firebase initialization deferred or offline fallback active.", err);
}

// LocalStorage Keys for persistent fallback
const STORAGE_KEYS = {
  USER: 'wikisuck_user',
  UPVOTED_REQUESTS: 'wikisuck_upvoted_requests',
  CUSTOM_SUGGESTIONS: 'wikisuck_custom_suggestions',
  BOOKMARKS: 'wikisuck_bookmarks'
};

/**
 * Get current authenticated user profile
 */
export function getCurrentUser() {
  if (auth && auth.currentUser) {
    return {
      uid: auth.currentUser.uid,
      displayName: auth.currentUser.displayName || 'Tinkerer',
      email: auth.currentUser.email || null,
      photoURL: auth.currentUser.photoURL || null,
      isAnonymous: auth.currentUser.isAnonymous,
      tinkerRank: 'Journeyman Artificer'
    };
  }

  // Local fallback user
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    if (raw) return JSON.parse(raw);
  } catch (e) {}

  const defaultGuest = {
    uid: 'guest_' + Math.random().toString(36).substring(2, 9),
    displayName: 'Apprentice Tinkerer',
    email: null,
    photoURL: null,
    isAnonymous: true,
    tinkerRank: 'Novice Mechanist'
  };
  try {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(defaultGuest));
  } catch (e) {}
  return defaultGuest;
}

/**
 * Set custom guest handle / nickname
 */
export function setGuestHandle(name) {
  const current = getCurrentUser();
  current.displayName = name.trim() || 'Apprentice Tinkerer';
  try {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(current));
  } catch (e) {}
  return current;
}

/**
 * Sign in with Google
 */
export async function loginWithGoogle() {
  if (isFirebaseConfigured && auth && googleProvider) {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return {
        uid: result.user.uid,
        displayName: result.user.displayName,
        email: result.user.email,
        photoURL: result.user.photoURL,
        isAnonymous: false,
        tinkerRank: 'Master Artificer'
      };
    } catch (e) {
      console.error("Google Auth failed:", e);
      throw e;
    }
  } else {
    // Offline simulation
    const guestUser = {
      uid: 'user_google_mock_' + Date.now().toString(36),
      displayName: 'Tinker Pioneer (Local)',
      email: 'pioneer@wikisuck.dev',
      photoURL: null,
      isAnonymous: false,
      tinkerRank: 'Master Artificer'
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(guestUser));
    return guestUser;
  }
}

/**
 * Sign out
 */
export async function logoutUser() {
  if (isFirebaseConfigured && auth) {
    await fbSignOut(auth);
  }
  const guestUser = {
    uid: 'guest_' + Math.random().toString(36).substring(2, 9),
    displayName: 'Apprentice Tinkerer',
    email: null,
    photoURL: null,
    isAnonymous: true,
    tinkerRank: 'Novice Mechanist'
  };
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(guestUser));
  return guestUser;
}

/**
 * Listen to auth state changes
 */
export function subscribeAuthState(callback) {
  if (isFirebaseConfigured && auth) {
    return onAuthStateChanged(auth, (user) => {
      callback(getCurrentUser());
    });
  } else {
    callback(getCurrentUser());
    return () => {};
  }
}

/**
 * Check if user has upvoted a request ID
 */
export function hasUpvoted(requestId) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.UPVOTED_REQUESTS);
    const list = raw ? JSON.parse(raw) : [];
    return list.includes(requestId);
  } catch (e) {
    return false;
  }
}

/**
 * Upvote a community suggestion (Simple upvote-only system)
 */
export async function upvoteRequest(requestId) {
  const currentUpvoted = getUpvotedList();
  if (currentUpvoted.includes(requestId)) {
    return { success: false, message: 'Already upvoted' };
  }

  // Record locally
  currentUpvoted.push(requestId);
  try {
    localStorage.setItem(STORAGE_KEYS.UPVOTED_REQUESTS, JSON.stringify(currentUpvoted));
  } catch (e) {}

  // Sync to Firestore if online
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, 'community_requests', requestId);
      await updateDoc(docRef, {
        upvotes: increment(1)
      });
    } catch (err) {
      console.warn("Firestore upvote sync note:", err);
    }
  }

  return { success: true };
}

export function getUpvotedList() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.UPVOTED_REQUESTS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Submit a new game companion suggestion
 */
export async function submitSuggestion(suggestionData) {
  const user = getCurrentUser();
  const newSuggestion = {
    id: 'req_' + Date.now().toString(36),
    title: suggestionData.title.trim(),
    game: suggestionData.game.trim(),
    category: suggestionData.category || 'RPG',
    description: suggestionData.description.trim(),
    requestedBy: user.displayName,
    authorUid: user.uid,
    upvotes: 1,
    createdAt: Date.now(),
    status: 'voting' // 'voting' | 'in_dev' | 'completed'
  };

  // Auto upvote by creator
  const upvoted = getUpvotedList();
  if (!upvoted.includes(newSuggestion.id)) {
    upvoted.push(newSuggestion.id);
    localStorage.setItem(STORAGE_KEYS.UPVOTED_REQUESTS, JSON.stringify(upvoted));
  }

  // Save to local custom suggestions
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_SUGGESTIONS);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift(newSuggestion);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_SUGGESTIONS, JSON.stringify(list));
  } catch (e) {}

  // Sync to Firestore if configured
  if (isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, 'community_requests', newSuggestion.id), newSuggestion);
    } catch (e) {
      console.warn("Firestore submit sync note:", e);
    }
  }

  return newSuggestion;
}

export function getCustomSuggestions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_SUGGESTIONS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}
