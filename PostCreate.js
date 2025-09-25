import React from "react";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import PostForm from "../components/PostForm";
import { v4 as uuidv4 } from "uuid";

export default function PostCreate() {
  const [posts, setPosts] = useLocalStorage("posts", []);
  const navigate = useNavigate();

  const handleSubmit = data => {
    setPosts([...posts, { ...data, id: uuidv4(), createdAt: new Date(), updatedAt: new Date(), tags: data.tags.split(",").map(t => t.trim()) }]);
    navigate("/");
  };

  return <PostForm initialData={{ title: "", author: "", content: "", tags: "" }} onSubmit={handleSubmit} />;
}
