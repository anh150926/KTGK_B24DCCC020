import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PostsContext } from "../context/PostsContext";
import PostForm from "../components/PostForm/PostForm";
import { Post } from "../types/Post";

const CreatePostPage: React.FC = () => {
  const { addPost } = useContext(PostsContext)!;
  const navigate = useNavigate();

  const handleAdd = (post: Post) => {
    addPost(post);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  return <PostForm onSubmit={handleAdd} />;
};

export default CreatePostPage;
