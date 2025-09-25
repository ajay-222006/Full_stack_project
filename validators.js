export function validatePost({ title, author, content }) {
  const errors = {};
  if (!title.trim()) errors.title = "Title is required";
  if (!author.trim()) errors.author = "Author is required";
  if (!content.trim() || content.length < 20) errors.content = "Content must be at least 20 characters";
  return errors;
}
