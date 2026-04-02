import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import CommentItem from "./components/CommentItem/commentItem";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState([]);

  const onAddComment = () => {
    if (name === "" || comment === "") return;

    const newComment = {
      id: uuidv4(),
      name,
      comment,
      isLiked: false,
    };

    setCommentsList([...commentsList, newComment]);
    setName("");
    setComment("");
  };

  const onDelete = (id) => {
    const filteredList = commentsList.filter(each => each.id !== id);
    setCommentsList(filteredList);
  };

  const onToggleLike = (id) => {
    const updatedList = commentsList.map(each => {
      if (each.id === id) {
        return { ...each, isLiked: !each.isLiked };
      }
      return each;
    });
    setCommentsList(updatedList);
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="top-section">
          <div className="form-section">
            <h1>Comments</h1>
            <p>Say something about 4.0 Technologies</p>
<div  className="content-items">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              placeholder="Your Comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <button onClick={onAddComment}>Add Comment</button>
            </div>

            <div className="count">
              <span>{commentsList.length}</span> Comments
            </div>
          </div>

          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
            className="image"
          />
        </div>

        <hr />

        <ul className="comments-list">
          {commentsList.map(each => (
            <CommentItem
              key={each.id}
              details={each}
              onDelete={onDelete}
              onToggleLike={onToggleLike}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App