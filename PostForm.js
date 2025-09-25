import React, { useState } from "react";
import { validatePost } from "../utils/validators";

export default function PostForm({ initialData, onSubmit }) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const validationErrors = validatePost(formData);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
    } else {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md max-w-lg mx-auto">
      <div className="mb-4">
        <label className="block mb-1">Title</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full border p-2 rounded" />
        {errors.title && <p className="text-red-500">{errors.title}</p>}
      </div>
      <div className="mb-4">
        <label className="block mb-1">Author</label>
        <input type="text" name="author" value={formData.author} onChange={handleChange} className="w-full border p-2 rounded" />
        {errors.author && <p className="text-red-500">{errors.author}</p>}
      </div>
      <div className="mb-4">
        <label className="block mb-1">Content</label>
        <textarea name="content" value={formData.content} onChange={handleChange} className="w-full border p-2 rounded" />
        {errors.content && <p className="text-red-500">{errors.content}</p>}
      </div>
      <div className="mb-4">
        <label className="block mb-1">Tags (comma separated)</label>
        <input type="text" name="tags" value={formData.tags} onChange={handleChange} className="w-full border p-2 rounded" />
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
    </form>
  );
}
