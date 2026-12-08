"use client";

import { GiHamburgerMenu } from "react-icons/gi";
import logo from "../assets/logo.png";
import { FaRegClock, FaSearch, FaTimes } from "react-icons/fa";
import { useEffect, useState } from "react";
import useDebounce from "./useDebounce";
import axios from "axios";
import Link from "next/link";
import SideBar from "./SideBar";

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 300);

  console.log(sidebarOpen);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setResults([]);
      return;
    }

    async function fetchBooks() {
      try {
        const { data } = await axios.get(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(
            debouncedSearch,
          )}`,
        );

        setResults(data);
        //  console.log("API response for:", debouncedSearch, data, "results:", results);
      } catch (err) {
        console.error("Search failed:", err);
      }
    }
    fetchBooks();
  }, [debouncedSearch]);

  return (
    <div id="__next">
    <div className="wrapper">
      <div className="search__background">
        <div className="search__wrapper">
          {/* <figure>
            <img src={logo.src}></img>
          </figure> */}
          <div className="search__content">
            <div className="search">
              <div className="search__input--wrapper">
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search__input"
                  placeholder="Search for books"
                  type="text"
                ></input>
                <div onClick={() => setSearchTerm("")} className="search__icon">
                    {searchTerm ? <FaTimes size={20} /> : <FaSearch size={20} />}
                  
                </div>
              </div>
            </div>
            <div className="sidebar__toggle--btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <GiHamburgerMenu size={24} />
            </div>
          </div>
          
          <div className={searchTerm ? "search__books--wrapper" : ""}>
            {results.map((book, index) => (
              <Link href={`/book/${book.id}`} className="search__book--link" key={index} onClick={() => setSearchTerm("")}>
                <audio src={book.audioLink}></audio>

                <figure
                  className="book__image--wrapper"
                  style={{ height: "80px", width: "80px", minWidth: "80px" }}
                >
                  <img
                    src={book.imageLink}
                    alt="book"
                    className="book__image"
                  ></img>
                </figure>
                <div>
                  <div className="serch__book--title">{book.title}</div>
                  <div className="search__book--author">{book.author}</div>
                  <div className="search__book--duration">
                    <div className="recommended__book--details">
                      <div className="recommende__book--details-icon">
                        <FaRegClock size={14} />
                      </div>
                      <div className="recommended__book--details-text">
                        04:52
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
        </div>
      </div>
    </div>
    
    {/* <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} /> */}
    </div>
  );
}
