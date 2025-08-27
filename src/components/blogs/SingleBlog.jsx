import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../navabar/Navbar";
import API from "../http"; // Axios instance
import { toast } from "react-toastify";

const SingleBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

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

  useEffect(() => {
    fetchBlog();
  }, [id]);

  // Delete blog
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      setDeleting(true);
      await API.delete( `/blog/${id}`);
      toast.success("Blog deleted successfully");
      navigate("/"); // Redirect back to blog list
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete blog");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="text-center mt-20 text-gray-600 text-lg">Loading blog...</div>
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
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{blog.title}</h1>
            
            {/* Meta info */}
            <div className="flex items-center text-gray-500 text-sm mb-6">
              <span>By <span className="font-medium">{blog.userEmail || "Admin"}</span></span>
              <span className="mx-2">|</span>
              <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-lg leading-relaxed mb-6">{blog.description}</p>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => navigate("/")}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition"
              >
                Back to Blogs
              </button>

              <Link
                to={`/edit-page/${blog.id}`}
                className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition"
              >
                Edit Blog
              </Link>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete Blog"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleBlog;
