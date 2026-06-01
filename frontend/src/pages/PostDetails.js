import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import CommentBox from "../components/CommentBox";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      const res = await API.get(`/posts/${id}`);
      setPost(res.data);
    };

    fetchPost();
  }, [id]);

  if (!post) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>

      <CommentBox postId={id} />
    </div>
  );
}