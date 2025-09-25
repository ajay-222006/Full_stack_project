import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import PostCard from "../components/PostCard";

export default function PostList() {
  const [posts, setPosts] = useLocalStorage("posts", []);
  const handleDelete = id => setPosts(posts.filter(p => p.id !== id));

  return (
    <div>
      {posts.length === 0 ? <p>No posts available</p> : posts.map(post => (
        <PostCard key={post.id} post={post} onDelete={handleDelete} />
      ))}
    </div>
  );
}
