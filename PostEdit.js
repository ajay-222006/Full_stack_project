import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import PostForm from "../components/PostForm";

export default function PostEdit() {
  const { id } = useParams();
  const [posts, setPosts] = useLocalStorage("posts", []);
  const navigate = useNavigate();
  const post = posts.find(p => p.id === id);

  const handleSubmit = data => {
    setPosts(posts.map(p => p.id === id ? { ...p, ...data, updatedAt: new Date(), tags: data.tags.split(",").map(t => t.trim()) } : p));
    navigate("/");
  };

  return post ? <PostForm initialData={{ ...post, tags: post.tags.join(", ") }} onSubmit={handleSubmit} /> : <p>Post not found</p>;
}
