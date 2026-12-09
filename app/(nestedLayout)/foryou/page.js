"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Books from "@/components/Books";
import SelectBook from "@/components/SelectBook";
import SkeletonBook from "@/components/SkeletonBook";

export default function ForYou() {
  const [selectedBook, setSelectedBook] = useState([]);
  const [recommendedBook, setRecommendedBook] = useState([]);
  const [suggestedBook, setSuggestedBook] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchSelectedData() {
    setLoading(true);
    const { data } = await axios.get(
      "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected",
    );
    setSelectedBook(data);
    setLoading(false);
  }

  async function fetchRecommendedData() {
    const { data } = await axios.get(
      "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
    );
    setRecommendedBook(data);
  }

  async function fetchSuggestedData() {
    const { data } = await axios.get(
      "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested",
    );
    setSuggestedBook(data);
  }

  useEffect(() => {
    fetchSelectedData();
    fetchRecommendedData();
    fetchSuggestedData();
  }, []);

  return (
    <div className="row">
      <div className="container">
        <div className="for-you__wrapper">
          <div className="for-you__title">Selected just for you</div>
          {loading ? (
            <div className="selected__book--skeleton"></div>
          ) : (
            <SelectBook selectedBook={selectedBook} />
          )}

          <div>
            <div className="for-you__title">Recommended For You</div>
            <div className="for-you__sub--title">
              We think you'll like these
            </div>
            <div className="for-you__recommended--books">
              {loading ? (
                <SkeletonBook />
              ) : (
                <Books recommendedBook={recommendedBook} />
              )}
            </div>
          </div>

          <div>
            <div className="for-you__title">Suggested Books</div>
            <div className="for-you__sub--title">Browse those books</div>
            <div className="for-you__recommended--books">
              {loading ? (
                <SkeletonBook />
              ) : (
                <Books suggestedBook={suggestedBook} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
