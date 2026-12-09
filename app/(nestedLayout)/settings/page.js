"use client";

import login from "@/assets/login.png";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState } from "react";

export default function Settings() {
  const { user, subscribed, subscription, openAuthModal } = useAuth();
  const [loading, setLoading] = useState(true);

  const planName =
    subscription?.items?.[0]?.price?.product?.name ||
    subscription?.role ||
    (subscribed ? "Premium" : "Basic");

  setInterval(() => {
    setLoading(false);
  }, [500]);

  return (
    <div className="container">
      <div className="row">
        {loading ? (
          <>
            <div className="section__title page__title">Settings</div>
            <div
              className="skeleton"
              style={{ width: "160px", height: "24px", marginBottom: "12px" }}
            ></div>
            <div
              className="skeleton"
              style={{ width: "280px", height: "24px", marginBottom: "32px" }}
            ></div>
            <div
              className="skeleton"
              style={{ width: "160px", height: "24px", marginBottom: "12px" }}
            ></div>
            <div
              className="skeleton"
              style={{ width: "280px", height: "24px" }}
            ></div>
          </>
        ) : user ? (
          <>
            <div className="section__title page__title">Settings</div>
            <div className="setting__content">
              <div className="settings__sub--title">Your Subscription plan</div>
              <div className="settings__text">{planName}</div>
              {planName === "Basic" && (
                <Link
                  href="/choose-plan"
                  className="btn settings__upgrade--btn"
                >
                  Upgrade to Premium
                </Link>
              )}
            </div>
            <div className="setting__content">
              <div className="settings__sub--title">Email</div>
              <div className="settings__text">{user.email}</div>
            </div>
          </>
        ) : (
          <>
            <div className="section__title page__title">Settings</div>
            <div className="settings__login--wrapper">
              <img alt="login" src={login.src}></img>
              <div className="settings__login--text">
                Log in to your account to see your details.
              </div>
              <button
                className="btn settings__login--btn"
                onClick={openAuthModal}
              >
                Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
