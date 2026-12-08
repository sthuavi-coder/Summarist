"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/init";
import google from "../assets/google.png";
import { AiOutlineClose } from "react-icons/ai";
import { useAuth } from "@/context/AuthContext";

export default function AuthModal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loginOrSignup, setloginOrSignup] = useState(true);
  const router = useRouter();
  const { modalOpen, closeAuthModal, handleSignOut } = useAuth();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/foryou");
      closeAuthModal()
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSignUp(e) {
    e.preventDefault();
    setError("");

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/foryou");
      closeAuthModal()
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGoogleAuth() {
    setError("");
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/foryou");
      closeAuthModal()
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGuestLogin() {
    setError("");
    try {
      await signInAnonymously(auth);
      router.push("foryou");
      closeAuthModal()
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleForgotPassword() {
    setError("");

    if (!email) {
      setError("Please enter your email address first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      console.log("password reset email sent!");
    } catch (error) {
      console.error(error.message);
    }
  }

  

  if (!modalOpen) return null;

  return (
    <main>
      <div className="modal-wrapper">
        <div className="modal">
          {loginOrSignup ? (
            <div className="modal-content">
              <h1 className="modal-title">Log in to Summarist</h1>
              <button
                className="guest-btn btn"
                type="button"
                onClick={handleGuestLogin}
              >
                Login as a Guest
              </button>
              <div className="modal-separator">or</div>
              <button
                className="google-btn btn"
                type="button"
                onClick={handleGoogleAuth}
              >
                <figure>
                  <img className="google-icon" src={google.src} alt="" />
                </figure>
                Login with Google
              </button>

              <div className="modal-separator">or</div>

              {error && <p style={{ color: "red" }}>{error}</p>}

              <form className="auth-form" onSubmit={handleLogin}>
                <input
                  className="auth-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Email Address"
                  required
                />
                <input
                  className="auth-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Password"
                  required
                />
                <button className="btn" type="submit">
                  Login
                </button>
              </form>
            </div>
          ) : (
            <div className="modal-content">
              <h1 className="modal-title">Sign up to Summarist</h1>
              <button
                className="google-btn btn"
                type="button"
                onClick={handleGoogleAuth}
              >
                <figure>
                  <img className="google-icon" src={google.src} alt="" />
                </figure>
                Sign up with Google
              </button>
              <div className="modal-separator">or</div>

              {error && <p style={{ color: "red" }}>{error}</p>}

              <form className="auth-form" onSubmit={handleSignUp}>
                <input
                  className="auth-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Email Address"
                  required
                />
                <input
                  className="auth-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Password"
                  required
                />
                <button className="btn" type="submit">
                  Sign up
                </button>
              </form>
            </div>
          )}

          {loginOrSignup ? (
            <>
              <div
                type="button"
                onClick={handleForgotPassword}
                className="auth-password--reset"
              >
                Forgot your password?
              </div>
              <button
                className="auth-signup-login"
                type="button"
                onClick={() => {
                  setError("");
                  setloginOrSignup(false);
                }}
              >
                Don't have an account?
              </button>
              <button onClick={handleSignOut}>logout</button>
              <div
                onClick={closeAuthModal}
                className="auth-close"
              >
                <AiOutlineClose />
              </div>
            </>
          ) : (
            <>
              <button
                className="auth-signup-login"
                type="button"
                onClick={() => {
                  setError("");
                  setloginOrSignup(true);
                }}
              >
                Already have an account?
              </button>
              <div
                onClick={closeAuthModal}
                className="auth-close"
              >
                <AiOutlineClose />
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import { auth } from '../firebase/init'
// import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

// export default function AuthModal() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();
//   const [loginOrSignup, setloginOrSignup] = useState(true);
//   const [error, setError] = useState("");

//   function handleLogin(e) {
//     e.preventDefault();
//     setError("");

//     signInWithEmailAndPassword(auth, email, password)
//     .then(({ user }) => {
//         console.log(user)
//         router.push('/foryou')
//     })
//     .catch((error) => {
//         console.log(error);
//     })
//   }

//   function handleSignUp(e) {
//     e.preventDefault();
//     setError("");

//     createUserWithEmailAndPassword(auth, email, password)
//     .then(({ user }) => {
//         console.log(user)
//     })
//     .catch((error) => {
//         console.log(error);
//     })

//   }

//   return (
//     <main>
//       {loginOrSignup ? (
//         <div>
//           <h1>Log in to Summarist</h1>
//           <button type="button">Login as a Guest</button>
//           <div>or</div>
//           <button type="button">Login with Google</button>
//           <div>or</div>

//             {error && <p style={{ color: "red" }}>{error}</p>}

//           <form onSubmit={handleLogin}>
//             <input
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               type="email"
//               placeholder="Email Address"
//               required
//             />
//             <input
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               type="password"
//               placeholder="Password"
//               required
//             />
//             <button type="submit">Login</button>
//           </form>
//         </div>
//       ) : (
//         <div>
//           <h1>Sign up to Summarist</h1>
//           <button type="button">Sign up with Google</button>
//           <div>or</div>

//             {error && <p style={{ color: "red" }}>{error}</p>}

//           <form onSubmit={handleSignUp}>
//             <input
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               type="email"
//               placeholder="Email Address"
//               required
//             />
//             <input
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               type="password"
//               placeholder="Password"
//               required
//             />
//             <button type="submit">Sign up</button>
//           </form>
//         </div>
//       )}

//       {loginOrSignup ? (
//         <>
//           <div>Forgot your password?</div>
//           <button
//             type="button"
//             onClick={() => setloginOrSignup(!loginOrSignup)}
//           >
//             Don't have an account?
//           </button>
//         </>
//       ) : (
//         <button type="button" onClick={() => setloginOrSignup(!loginOrSignup)}>
//           Already have an account?
//         </button>
//       )}
//     </main>
//   );
// }
