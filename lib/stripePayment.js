import { getAuth } from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
} from "firebase/firestore";

export const getCheckoutUrl = async (app, priceId, trialDays = 0) => {
  const auth = getAuth(app);
  const userId = auth.currentUser?.uid;
  if (!userId) throw new Error("User is not authenticated");

  const db = getFirestore(app);
  const checkoutSessionRef = collection(
    db,
    "customers",
    userId,
    "checkout_sessions",
  );

  const sessionData = {
    price: priceId,
    success_url: window.location.origin,
    cancel_url: window.location.origin,
  };

  if (trialDays > 0) {
    sessionData.trial_period_days = trialDays;
  }

  const docRef = await addDoc(checkoutSessionRef, sessionData);

  return new Promise((resolve, reject) => {
    const unsubscribe = onSnapshot(docRef, (snap) => {
      const data = snap.data();
      if (!data) return;

      const { error, url } = data;
      if (error) {
        unsubscribe();
        reject(new Error(`An error occurred: ${error.message}`));
      }
      if (url) {
        unsubscribe();
        resolve(url);
      }
    });
  });
};
