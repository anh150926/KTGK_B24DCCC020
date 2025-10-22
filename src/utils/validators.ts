export const validatePost = (title: string, author: string, content: string) => {
  const errors: string[] = [];
  if (!title || title.length < 10) errors.push("Tiêu đề phải ít nhất 10 ký tự");
  if (!author || author.length < 3) errors.push("Tác giả phải ít nhất 3 ký tự");
  if (!content || content.length < 50) errors.push("Nội dung phải ít nhất 50 ký tự");
  return errors;
};
