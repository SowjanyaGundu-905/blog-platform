import React, { useState } from "react";
import API from "../services/api";

export default function CreatePost() {
  const [form, setForm] = useState({ title: "", content: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createPost = async (e) => {
    e.preventDefault();

    await API.post("/posts", form);

    alert("Post created");
  };

  return (
    <form onSubmit={createPost} style={{ padding: "20px" }}>
      <h2>Create Post</h2>

      <input name="title" placeholder="Title" onChange={handleChange} />
      <br />

      <textarea name="content" placeholder="Content" onChange={handleChange} />
      <br />

      <button type="submit">Post</button>
    </form>
  );
}