import React, { useContext, useState } from "react";
import { PostsContext } from "../context/PostsContext";
import PostCard from "../components/PostCard/PostCard";
import PostFilter from "../components/PostFilter";

const HomePage: React.FC = () => {
  const postsCtx = useContext(PostsContext)!;
  const [keyword, setKeyword] = useState("");

  const filtered = postsCtx.posts.filter(p =>
    p.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Tổng bài viết: {filtered.length}</h2>
      <PostFilter onFilter={setKeyword} />
      <div className="grid">
        {filtered.map(p => (
          <PostCard key={p.id} post={p} onDelete={postsCtx.deletePost} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
