import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post, onDelete }) {
  return (
    <div className="bg-white shadow-md p-4 rounded mb-4">
      <h2 className="text-xl font-bold">{post.title}</h2>
      <p className="text-gray-600">By {post.author} | {new Date(post.createdAt).toLocaleDateString()}</p>
      <p className="mt-2">{post.content.slice(0, 100)}...</p>
      <div className="mt-4 flex gap-2">
        <Link to={`/posts/${post.id}`} className="text-blue-600">View</Link>
        <Link to={`/posts/${post.id}/edit`} className="text-green-600">Edit</Link>
        <button onClick={() => onDelete(post.id)} className="text-red-600">Delete</button>
      </div>
    </div>
  );
}
