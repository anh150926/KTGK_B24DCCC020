import React, { useState, ChangeEvent } from "react";
import { Post } from "../../types/Post";
import { validatePost } from "../../utils/validators";
import "./PostForm.css";

interface Props {
  defaultValues?: Partial<Post>;
  onSubmit: (post: Post) => void;
}

const PostForm: React.FC<Props> = ({ defaultValues, onSubmit }) => {
  const [title, setTitle] = useState(defaultValues?.title || "");
  const [author, setAuthor] = useState(defaultValues?.author || "");
  const [thumbnail, setThumbnail] = useState(defaultValues?.thumbnail || "");
  const [content, setContent] = useState(defaultValues?.content || "");
  const [category, setCategory] = useState(defaultValues?.category || "Khác");
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = () => {
    const errs = validatePost(title, author, content);
    if (errs.length) {
      setErrors(errs);
      return;
    }
    const post: Post = {
      id: Date.now(),
      title,
      author,
      thumbnail,
      content,
      category,
      createdAt: new Date().toISOString(),
    };
    onSubmit(post);
  };

  return (
    <div className="post-form">
      <h2>Thông tin bài viết</h2>
      {errors.map((e, i) => <p key={i} className="error">{e}</p>)}
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Tiêu đề" />
      <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Tác giả" />
      <input value={thumbnail} onChange={e => setThumbnail(e.target.value)} placeholder="URL ảnh" />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Nội dung..." />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Công nghệ</option>
        <option>Ẩm thực</option>
        <option>Du lịch</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>
      <button onClick={handleSubmit}>Lưu</button>
    </div>
  );
};

export default PostForm;
