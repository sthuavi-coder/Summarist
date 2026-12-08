import { AiFillPlayCircle } from "react-icons/ai";


export default function SelectBook({ selectedBook }) {
    return (
        selectedBook.map((book, index) => (
                    <a href={`/book/${book.id}`} className="selected__book" key={index}>
                      <div className="selected__book--sub-title">{book.subTitle}</div>
                      <div className="selected__book--line"></div>
                      <div className="selected__book--content">
                        <figure
                          className="book__image--wrapper"
                          style={{ height: "140px", width: "140px", minWidth: "140px" }}
                        >
                          <img className="book__image" src={book.imageLink}></img>
                        </figure>
                        <div className="selected__book--text">
                          <div className="selected__book--title">{book.title}</div>
                          <div className="selected__book--author">{book.author}</div>
                          <div className="selected__book--duration-wrapper">
                            <div className="selected__book--icon">
                              <AiFillPlayCircle size={40} />
                            </div>
                            <div className="selected__book--duration">
                              3 mins 23 secs
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  ))
    )
}