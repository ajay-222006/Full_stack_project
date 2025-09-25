import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 mb-6">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">Post Management</Link>
        <Link to="/posts/new" className="bg-white text-blue-600 px-4 py-2 rounded">New Post</Link>
      </div>
    </header>
  );
}
