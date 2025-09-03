import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../navabar/Navbar";
import { toast } from "react-toastify";
import { API, apiAuth } from "../http";

const SingleBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);

  // Fetch single blog
  const fetchBlog = async () => {
    try {
      const res = await API.get(`/blog/${id}`);
      setBlog(res.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch blog");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  // Fetch comments
  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${id}`);
      setComments(res.data.data || []);
    } catch (error) {
      toast.error("Failed to load comments");
    }
  };

  // Post new comment
  const handleAddComment = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to add comments");
      return; // stop if user is not logged in
    }

    if (!commentText.trim()) return;

    setCommentLoading(true);
    try {
      const res = await apiAuth.post(`/comments`, {
        blogId: id,
        message: commentText,
      });

      setComments((prev) => [res.data.data, ...prev]);
      setCommentText("");
      toast.success("Comment added successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add comment");
    } finally {
      setCommentLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
    fetchComments();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="text-center mt-20 text-gray-600 text-lg">
          Loading blog...
        </div>
      </>
    );
  }

  if (!blog) return null;

  return (
    <>
      <Navbar />
      <div className="bg-gray-100 py-12 min-h-screen">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
          {/* Blog Image */}
          {blog.img && (
            <div className="relative h-96 overflow-hidden">
              <img
                src={`http://localhost:4000/storage/${blog.img}`}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Blog Content */}
          <div className="p-10">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
              {blog.title}
            </h1>

            {/* Meta info */}
            <div className="flex items-center text-gray-500 text-sm mb-6">
              <span>
                By{" "}
                <span className="font-medium">{blog.userEmail || "Admin"}</span>
              </span>
              <span className="mx-2">|</span>
              <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {blog.description}
            </p>

            {/* Comment Section */}
            <div className="mt-10">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                Comments ({comments.length})
              </h2>

              {/* Comment Form */}
              <form onSubmit={handleAddComment} className="flex gap-3 mb-6">
                <input
                  type="text"
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={commentLoading}
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {commentLoading ? "Posting..." : "Post"}
                </button>
              </form>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.length > 0 ? (
                  comments.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 bg-gray-50 border rounded-lg shadow-sm"
                    >
                      <p className="text-gray-800">{c.message}</p>
                      <div className="text-xs text-gray-500 mt-2">
                        By {c.email || "Anonymous"} •{" "}
                        {new Date(c.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No comments yet. Be first!</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleBlog;
