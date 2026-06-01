import React, { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };

  // remove deleted post from UI
  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post._id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Posts</h2>

      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}