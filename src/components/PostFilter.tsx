import React from "react";

interface Props {
  onFilter: (keyword: string) => void;
}

const PostFilter: React.FC<Props> = ({ onFilter }) => (
  <input
    type="text"
    placeholder="Tìm kiếm bài viết..."
    onChange={(e) => onFilter(e.target.value)}
  />
);

export default PostFilter;
