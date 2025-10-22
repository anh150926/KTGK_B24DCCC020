import React, { createContext, useState, ReactNode } from "react";
import { seedPosts } from "../data/seedPosts";
import { Post } from "../types/Post";

interface PostsContextType {
  posts: Post[];
  addPost: (post: Post) => void;
  deletePost: (id: number) => void;
  updatePost: (id: number, post: Post) => void;
}

export const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const PostsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>(seedPosts);

  const addPost = (post: Post) => setPosts([...posts, post]);

  const deletePost = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  const updatePost = (id: number, updated: Post) => {
    setPosts(posts.map(p => (p.id === id ? updated : p)));
  };

  return (
    <PostsContext.Provider value={{ posts, addPost, deletePost, updatePost }}>
      {children}
    </PostsContext.Provider>
  );
};
