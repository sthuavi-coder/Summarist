"use client";

import Link from "next/link";
import logo from "../assets/logo.png";
import {
  FaBookmark,
  FaCog,
  FaHome,
  FaPen,
  FaQuestionCircle,
  FaSearch,
  FaSignInAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

export default function SideBar({ sidebarOpen, setSidebarOpen }) {
  const { user, openAuthModal, handleSignOut } = useAuth();
  const [activeTab, setActiveTab] = useState("forYou");

  return (
    <>
      <div
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={` ${sidebarOpen ? "sidebar__overlay" : "sidebar__overlay--hidden"} `}
      ></div>
      <div
        className={`sidebar ${sidebarOpen ? "sidebar--opened" : "sidebar--closed"}`}
      >
        <div className="sidebar__logo">
          <img src={logo.src} alt="logo"></img>
        </div>
        <div className="sidebar__wrapper">
          <div className="sidebar__top">
            <Link
              href="/foryou"
              className="sidebar__link--wrapper"
              onClick={() => setActiveTab("forYou")}
            >
              <div
                className={
                  activeTab === "forYou"
                    ? `sidebar__link--line active-tab`
                    : `sidebar__link--line`
                }
              ></div>
              <div className="sidebar__icon--wrapper">
                <FaHome size={20} />
              </div>
              <div className="sidebar__link--text">For you</div>
            </Link>
            <Link
              href="/library"
              className="sidebar__link--wrapper"
              onClick={() => setActiveTab("library")}
            >
              <div
                className={
                  activeTab === "library"
                    ? `sidebar__link--line active-tab`
                    : `sidebar__link--line`
                }
              ></div>
              <div className="sidebar__icon--wrapper">
                <FaBookmark size={20} />
              </div>
              <div className="sidebar__link--text">My Library</div>
            </Link>
            <div
              href="/#"
              className="sidebar__link--wrapper sidebar__link--not-allowed"
            >
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <FaPen size={20} />
              </div>
              <div className="sidebar__link--text">Highlights</div>
            </div>
            <div
              href="/#"
              className="sidebar__link--wrapper sidebar__link--not-allowed"
            >
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <FaSearch size={20} />
              </div>
              <div className="sidebar__link--text">Search</div>
            </div>
          </div>
          <div className="sidebar__bottom">
            <Link
              href="/settings"
              className="sidebar__link--wrapper"
              onClick={() => setActiveTab("settings")}
            >
              <div
                className={
                  activeTab === "settings"
                    ? `sidebar__link--line active-tab`
                    : `sidebar__link--line`
                }
              ></div>
              <div className="sidebar__icon--wrapper">
                <FaCog size={20} />
              </div>
              <div className="sidebar__link--text">Settings</div>
            </Link>
            <div className="sidebar__link--wrapper sidebar__link--not-allowed">
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <FaQuestionCircle size={20} />
              </div>
              <div className="sidebar__link--text">Help & Support</div>
            </div>
            <div
              className="sidebar__link--wrapper"
              onClick={user ? handleSignOut : openAuthModal}
            >
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                {user ? <FaSignOutAlt size={20} /> : <FaSignInAlt size={20} />}
              </div>
              <div className="sidebar__link--text">
                {user ? "Logout" : "Login"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
