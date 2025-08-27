import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../navabar/Navbar";
import API from "../http"; // Axios instance
import { toast } from "react-toastify";

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMyBlogs = async () => {
    try {
      const res = await API.get("/blog/user"); // call backend route
      setBlogs(res.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  return (
    <>
      <Navbar />
      <div className="bg-gray-100 py-10 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-10 text-center">
            My Blogs
          </h1>

          {loading ? (
            <p className="text-center text-gray-600">Loading blogs...</p>
          ) : blogs.length === 0 ? (
            <p className="text-center text-gray-600">No blogs available</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col transition transform hover:scale-105 duration-300"
                >
                  {blog.img && (
                    <img
                      src={`http://localhost:4000/storage/${blog.img}`}
                      alt={blog.title}
                      className="w-full h-64 object-cover"
                    />
                  )}

                  <div className="p-6 flex flex-col flex-grow">
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                      {blog.title}
                    </h2>
                    <p className="text-gray-700 flex-grow mb-4">
                      {blog.description.length > 200
                        ? blog.description.substring(0, 200) + "..."
                        : blog.description}
                    </p>

                    <div className="flex gap-2 mt-auto">
                      <button
                        onClick={() => navigate(`/blog/${blog.id}`)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition duration-200"
                      >
                        View
                      </button>

                      <button
                        onClick={() => navigate(`/edit-blog/${blog.id}`)}
                        className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition duration-200"
                      >
                        Edit
                      </button>

                      <button
                        onClick={async () => {
                          try {
                            await API.delete(`/blog/${blog.id}`);
                            toast.success("Blog deleted successfully");
                            setBlogs((prev) =>
                              prev.filter((b) => b.id !== blog.id)
                            );
                          } catch (error) {
                            toast.error(
                              error.response?.data?.message || "Delete failed"
                            );
                          }
                        }}
                        className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition duration-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyBlogs;
