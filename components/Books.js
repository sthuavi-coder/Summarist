import { AiOutlineClockCircle, AiOutlineStar } from "react-icons/ai";


export default function Books({ recommendedBook, suggestedBook }) {
    return (
        (suggestedBook || recommendedBook).map((books, index) => (
                        <a
                          className="for-you__recommended--books-link"
                          href={`/book/${books.id}`}
                          key={index}
                        >
                          {books.subscriptionRequired ? (
                            <div className="book__pill book__pill--subscription-required">
                              Premium
                            </div>
                          ) : (
                            ""
                          )}
                          <figure className="book__image--wrapper">
                            <img className="book__image" src={books.imageLink}></img>
                          </figure>
                          <div className="recommended__book--title">{books.title}</div>
                          <div className="recommended__book--author">
                            {books.author}
                          </div>
                          <div className="recommended__book--sub-title">
                            {books.subTitle}
                          </div>
                          <div className="recommended__book--details-wrapper">
                            <div className="recommended__book--details">
                              <div className="recommended__book--details-icon">
                                <AiOutlineClockCircle size={20} />
                              </div>
                              <div className="recommended__book--details-text">
                                03:24
                              </div>
                            </div>
                            <div className="recommended__book--details">
                              <div className="recommended__book--details-icon">
                                <AiOutlineStar size={20} />
                              </div>
                              <div className="recommended__book--details-text">
                                {books.averageRating}
                              </div>
                            </div>
                          </div>
                        </a>
                      ))
    )
}