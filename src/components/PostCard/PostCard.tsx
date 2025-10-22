import React from "react";
import { Link } from "react-router-dom";
import { Post } from "../../types/Post";
import { truncate } from "../../utils/text";
import { formatDate } from "../../utils/formatDate";
import "./PostCard.css";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<Props> = ({ post, onDelete }) => (
  <div className="post-card">
    <img src={post.thumbnail} alt={post.title} />
    <h3>{post.title}</h3>
    <p className="meta">{post.author} • {formatDate(post.createdAt)}</p>
    <p>{truncate(post.content)}</p>
    <div className="actions">
      <Link to={`/posts/${post.id}`}>Đọc thêm</Link>
      <button onClick={() => onDelete(post.id)}>Xóa</button>
    </div>
  </div>
);

export default PostCard;
