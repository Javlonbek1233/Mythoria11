import React, { useState, useEffect } from 'react';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { doc, onSnapshot, setDoc, serverTimestamp, collection, getDocs } from 'firebase/firestore';
import { GameState, UserProfile, InventoryItem, LoreEntry, Spell, Quest } from '../types';
import { INITIAL_SPELLS, INITIAL_LORE, INITIAL_QUESTS } from '../constants';

export function useGameState() {
  const [state, setState] = useState<GameState>({
    user: null,
    inventory: [],
    quests: INITIAL_QUESTS,
    lore: INITIAL_LORE,
    spells: INITIAL_SPELLS,
    loading: true,
  });

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        
        // Listen to user profile
        const unsubUser = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setState(prev => ({ ...prev, user: docSnap.data() as UserProfile, loading: false }));
          } else {
            // New user initialization
            const newUser: UserProfile = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName,
              email: firebaseUser.email,
              level: 1,
              experience: 0,
              gold: 500,
              createdAt: serverTimestamp(),
              lastActive: serverTimestamp(),
            };
            setDoc(userRef, newUser).catch(err => handleFirestoreError(err, OperationType.CREATE, `users/${firebaseUser.uid}`));
          }
        }, err => handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`));

        // Listen to inventory
        const invRef = collection(db, 'users', firebaseUser.uid, 'inventory');
        const unsubInv = onSnapshot(invRef, (snap) => {
          const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as InventoryItem));
          setState(prev => ({ ...prev, inventory: items }));
        });

        return () => {
          unsubUser();
          unsubInv();
        };
      } else {
        setState(prev => ({ ...prev, user: null, inventory: [], loading: false }));
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const logout = () => signOut(auth);

  return { ...state, login, logout };
}
