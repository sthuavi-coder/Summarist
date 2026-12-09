"use client";

import { useState } from "react";
import SideBar from "./SideBar";
import SearchBar from "./SearchBar";

export default function DashboardShell({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className='layout-container'>
              <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
              <div className='right-column'>
              <SearchBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
              <main className='page-content'> {children}</main>
             </div>
            </div>
    )
}