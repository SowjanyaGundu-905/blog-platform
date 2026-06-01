import React from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function PostCard({ post, onDelete }) {

  const deletePost = async () => {
    try {
      await API.delete(`/posts/${post._id}`);

      // remove from UI instantly
      onDelete(post._id);

    } catch (error) {
      alert("Delete failed. Login required or not owner");
      console.log(error);
    }
  };

  return (
    <div style={styles.card}>
      <h3>{post.title}</h3>
      <p>{post.content.substring(0, 100)}...</p>

      <Link to={`/post/${post._id}`}>Read More</Link>

      <br />

      <button onClick={deletePost} style={styles.btn}>
        Delete
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "10px",
    marginBottom: "10px"
  },
  btn: {
    marginTop: "10px",
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer"
  }
};