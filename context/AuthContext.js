"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/firebase/init";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    const loggedInOrOut = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        console.log(
          "logged in as:",
          currentUser.isAnonymous ? "Guest" : currentUser.email,
          currentUser,
        );
      } else {
        console.log("logged out");
        setSubscription(null);
      }
    });
    return () => loggedInOrOut();
  }, []);

  useEffect(() => {
    if (!user) return;

    const subscriptionsRef = collection(
      db,
      "customers",
      user.uid,
      "subscriptions",
    );
    const q = query(
      subscriptionsRef,
      where("status", "in", ["trialing", "active"]),
    );

    const unsubscribeSub = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const subDoc = snapshot.docs[0];
          setSubscription({ id: subDoc.id, ...subDoc.data() });
        } else {
          setSubscription(null);
        }
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching subscription:", error);
        setSubscription(null);
        setLoading(false);
      },
    );

    return () => unsubscribeSub();
  }, [user]);

  const subscribed = Boolean(subscription);

  const openAuthModal = () => setModalOpen(true);
  const closeAuthModal = () => setModalOpen(false);

  async function handleSignOut() {
    try {
      await signOut(auth);
      setSubscription(null);
      closeAuthModal();
    } catch (error) {
      console.error("Logout error:", error);
    }
  }


   useEffect(() => {
    if (loading) return;

    if (!user) {
      console.log("Auth Status: Logged Out | Email: None | Plan: None");
      return;
    }

    const email = user.isAnonymous ? "Guest (Anonymous)" : user.email;
    const planName =
      subscription?.items?.[0]?.price?.product?.name ||
      subscription?.role ||
      (subscribed ? "Premium" : "Basic (Free)");

    console.log(
      `Auth Status: Logged In | Email: ${email} | Plan: ${planName} (${
        subscription?.status || "free"
      })`,
    );
  }, [user, subscription, subscribed, loading]);



  
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        modalOpen,
        openAuthModal,
        closeAuthModal,
        handleSignOut,
        subscription,
        subscribed,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
