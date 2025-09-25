import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PostView({ posts, setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const found = posts.find(p => p.id === id);
    if (!found) navigate("/");
    else setPost(found);
  }, [id, posts, navigate]);

  function handleDelete() {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter(p => p.id !== id));
      navigate("/");
    }
  }

  if (!post) return null;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-600 mb-4">
        By {post.author} | Created: {new Date(post.createdAt).toLocaleString()} | Last updated:{" "}
        {new Date(post.updatedAt).toLocaleString()}
      </p>
      <div className="prose max-w-none mb-4 whitespace-pre-wrap">{post.content}</div>
      <div className="mb-4">
        {post.tags.map(tag => (
          <span
            key={tag}
            className="inline-block bg-blue-200 text-blue-800 text-sm px-2 py-1 rounded mr-2 mb-2"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="space-x-4">
        <Link
          to={`/posts/${post.id}/edit`}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Edit
        </Link>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete
        </button>
        <Link
          to="/"
          className="text-blue-600 hover:underline ml-4 inline-block"
        >
          Back to list
        </Link>
      </div>
    </div>
  );
}
import React from "react";
import { useParams, Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";

export default function PostView() {
  const { id } = useParams();
  const [posts] = useLocalStorage("posts", []);
  const post = posts.find(p => p.id === id);

  if (!post) return <p>Post not found</p>;

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <p className="text-gray-600">By {post.author} | Created: {new Date(post.createdAt).toLocaleString()}</p>
      <p className="mt-4">{post.content}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map(tag => <span key={tag} className="bg-gray-200 px-2 py-1 rounded">{tag}</span>)}
      </div>
      <Link to="/" className="mt-4 inline-block text-blue-600">Back to list</Link>
    </div>
  );
}
