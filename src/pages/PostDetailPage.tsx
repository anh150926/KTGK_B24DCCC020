import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PostsContext } from "../context/PostsContext";
import { formatDate } from "../utils/formatDate";

const PostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { posts, deletePost } = useContext(PostsContext)!;
  const navigate = useNavigate();

  const post = posts.find(p => p.id === Number(id));
  if (!post) return <p>Không tìm thấy bài viết!</p>;

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <img src={post.thumbnail} alt={post.title} />
      <p>{post.author} • {formatDate(post.createdAt)}</p>
      <p>{post.content}</p>
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Sửa</button>
      <button onClick={() => { deletePost(post.id); navigate("/"); }}>Xóa</button>
      <button onClick={() => navigate("/")}>Quay lại</button>
    </div>
  );
};

export default PostDetailPage;
