"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AiOutlineAudio,
  AiOutlineBulb,
  AiOutlineClockCircle,
  AiOutlineRead,
  AiOutlineStar,
} from "react-icons/ai";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { useAuth } from "@/context/AuthContext";

export default function BookPage() {
  const { user, openAuthModal, subscribed } = useAuth();
  const { id } = useParams();
  const [bookData, setBookData] = useState({});
  const [isFavorite, setIsFavorite] = useState(false);
  const [savedBook, setSavedBook] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  function handleReadClick() {
    if (!user) {
      openAuthModal();
      return;
    }
  }

  async function booksData() {
    setLoading(true);
    const { data } = await axios.get(
      `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
    );
    setBookData(data);
    setLoading(false);
  }

  useEffect(() => {
    booksData();
  }, []);

  function checkPremium() {
    if (user) {
      if (bookData.subscriptionRequired && !subscribed) {
        router.push("/choose-plan");
      } else if (!bookData.subscriptionRequired || subscribed) {
        router.push(`/player/${bookData.id}`);
      }
    }
    return;
  }

  function checkFavorite() {
    if (user) {
      setIsFavorite(!isFavorite);
      setSavedBook([...savedBook, bookData]);
    } else {
      handleReadClick();
    }
  }

  return (
    <main>
      <div className="row">
        <div className="container">
          <div className="inner__wrapper">
            {loading ? (
              <div className="inner__book--skeleton">
                <div className="inner__book--skeleton-content">
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "70%",
                      height: "32px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "40%",
                      height: "32px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "100%",
                      height: "32px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "45%",
                      height: "64px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "50%",
                      height: "32px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "20%",
                      height: "32px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "50%",
                      height: "64px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{
                      width: "80%",
                      height: "180px",
                      marginBottom: "16px",
                    }}
                  ></div>
                  <div
                    className="inner-skeleton"
                    style={{ width: "80%", height: "268px" }}
                  ></div>
                </div>
              </div>
            ) : (
              <div className="inner__book">
                <div className="inner-book__title">
                  {bookData.title}
                  {bookData.subscriptionRequired ? "(Premium)" : ""}
                </div>
                <div className="inner-book__author">{bookData.author}</div>
                <div className="inner-book__sub--title">
                  {bookData.subTitle}
                </div>
                <div className="inner-book__wrapper">
                  <div className="inner-book__description--wrapper">
                    <div className="inner-book__description">
                      <div className="inner-book__icon">
                        <AiOutlineStar size={24} />
                      </div>
                      <div className="inner-book__overall--rating">
                        {bookData.averageRating} &nbsp;
                      </div>
                      <div className="inner-book__total--rating">
                        {bookData.totalRating} &nbsp; ratings
                      </div>
                    </div>
                    <div className="inner-book__description">
                      <div className="inner-book__icon">
                        <AiOutlineClockCircle size={24} />
                      </div>
                      <div className="inner-book__duration">03:24</div>
                    </div>
                    <div className="inner-book__description">
                      <div className="inner-book__icon">
                        <AiOutlineAudio size={24} />
                      </div>
                      <div className="inner-book__type">{bookData.type}</div>
                    </div>
                    <div className="inner-book__description">
                      <div className="inner-book__icon">
                        <AiOutlineBulb size={24} />
                      </div>
                      <div className="inner-book__key--ideas">
                        {bookData.keyIdeas} Key ideas
                      </div>
                    </div>
                  </div>
                </div>

                <div className="inner-book__read--btn-wrapper">
                  <button
                    onClick={() => {
                      checkPremium();
                      handleReadClick();
                    }}
                    className="inner-book__read--btn"
                  >
                    <div className="inner-book__read--icon">
                      <AiOutlineRead size={24} />
                    </div>
                    <div className="inner-book__read--text">Read</div>
                  </button>
                  <button
                    onClick={() => {
                      checkPremium();
                      handleReadClick();
                    }}
                    className="inner-book__read--btn"
                  >
                    <div className="inner-book__read--icon">
                      <AiOutlineAudio size={24} />
                    </div>
                    <div className="inner-book__read--text">Listen</div>
                  </button>
                </div>
                <div onClick={checkFavorite} className="inner-book__bookmark">
                  <div className="inner-book__bookmark--icon">
                    {isFavorite ? (
                      <BsBookmarkFill size={24} />
                    ) : (
                      <BsBookmark size={24} />
                    )}
                  </div>
                  <div className="inner-book__bookmark--text">
                    {isFavorite
                      ? "Saved in My Library"
                      : "Add title to My Library"}
                  </div>
                </div>

                <div className="inner-book__secondary--title">
                  What's it about?
                </div>

                <div className="inner-book__tags--wrapper">
                  <div className="inner-book__tag">{bookData?.tags?.[0]}</div>
                  <div className="inner-book__tag">{bookData?.tags?.[1]}</div>
                </div>

                <div className="inner-book__book--description">
                  {bookData.bookDescription}
                </div>

                <h2 className="inner-book__secondary--title">
                  About the author
                </h2>

                <div className="inner-book__author--description">
                  {bookData.authorDescription}
                </div>
              </div>
            )}

            <div className="inner-book--img-wrapper">
              <figure
                className="book__image--wrapper"
                style={{ height: "300px", width: "300px", minWidth: "300px" }}
              >
                {loading ? (
                  <div
                    className="inner__book--skeleton-img"
                    style={{
                      width: "300px",
                      height: "300px",
                      marginBottom: "16px",
                    }}
                  ></div>
                ) : (
                  <img className="book__image" src={bookData.imageLink}></img>
                )}
              </figure>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
