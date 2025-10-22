import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PostsContext } from "../context/PostsContext";
import PostForm from "../components/PostForm/PostForm";
import { Post } from "../types/Post";

const EditPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { posts, updatePost } = useContext(PostsContext)!;
  const navigate = useNavigate();

  const post = posts.find(p => p.id === Number(id));
  if (!post) return <p>Không tìm thấy bài viết!</p>;

  const handleUpdate = (data: Post) => {
    updatePost(post.id, data);
    alert("Cập nhật thành công!");
    navigate(`/posts/${post.id}`);
  };

  return <PostForm defaultValues={post} onSubmit={handleUpdate} />;
};

export default EditPostPage;
