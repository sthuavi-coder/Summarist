"use client";

import SkeletonBook from "@/components/SkeletonBook";
import { useEffect, useState } from "react";

export default function library() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setInterval(() => {
      setLoading(false);
    }, [500]);
  }, []);

  return (
    <div className="row">
      <div className="container">
        <div className="for-you__title">Saved Books</div>
        <div className="for-you__sub--title">0 items</div>
        <div className="finished__books--block-wrapper">
          {loading ? (
            <SkeletonBook />
          ) : (
            <>
              <div className="finished__books--title">
                Save your favorite books!
              </div>
              <div className="finished__books--sub-title">
                When you save a book, it will appear here.
              </div>
            </>
          )}
        </div>
        <div className="for-you__title">Finished</div>
        <div className="for-you__sub--title">0 items</div>
        <div className="finished__books--block-wrapper">
          {loading ? (
            <SkeletonBook />
          ) : (
            <>
              <div className="finished__books--title">Done and dusted!</div>
              <div className="finished__books--sub-title">
                When you finish a book, you can find it here later.
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// #e0e0e0 skeleton color - implement tomorrow
