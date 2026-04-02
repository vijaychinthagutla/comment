import "./CommentItem.css";

function CommentItem(props) {
  const { details, onDelete, onToggleLike } = props;
  const { id, name, comment, isLiked } = details;

  const firstLetter = name[0].toUpperCase();

  return (
    <li className="comment-item">
      <div className="profile">{firstLetter}</div>

      <div className="content">
        <div className="name-time">
          <h4>{name}</h4>
          <p>Just now</p>
        </div>

        <p className="comment-text">{comment}</p>

        <div className="actions">
          <button
            className={isLiked ? "liked" : ""}
            onClick={() => onToggleLike(id)}>👍 Like
            </button>

          <button onClick={() => onDelete(id)}>🗑</button>
        </div>
      </div>
    </li>
  );
}

export default CommentItem;