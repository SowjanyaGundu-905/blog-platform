import React, { useState } from "react";
import API from "../services/api";

export default function CommentBox({ postId }) {
  const [text, setText] = useState("");

  const addComment = async () => {
    await API.post(`/comments/${postId}`, { text });
    setText("");
    alert("Comment added");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Comments</h3>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write comment"
      />

      <button onClick={addComment}>Post</button>
    </div>
  );
}