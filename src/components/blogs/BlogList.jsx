import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../navabar/Navbar";
import { toast } from "react-toastify";
import { API } from "../http";


const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blog");
      setBlogs(res.data.data || []);
      setFilteredBlogs(res.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);


  useEffect(() => {
    if (search.trim() === "") {
      setFilteredBlogs(blogs);
    } else {
      setFilteredBlogs(
        blogs.filter((blog) =>
          blog.title.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, blogs]);

  return (
    <>
      <Navbar />
      <div className="bg-gray-100 py-10 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">

          <div className="flex items-center justify-between mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
              All Blogs
            </h1>
            <input
              type="text"
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-64"
            />
          </div>

          {loading ? (
            <p className="text-center text-gray-600">Loading blogs...</p>
          ) : filteredBlogs.length === 0 ? (
            <p className="text-center text-gray-600">No blogs available</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col transition transform hover:scale-105 duration-300"
                >
                  {/* Blog Image */}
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


                    <button
                      onClick={() => navigate(`/blog/${blog.id}`)}
                      className="mt-auto inline-block px-4 py-2 text-white bg-red-600 hover:bg-red-700 rounded-lg font-medium transition duration-200"
                    >
                      Read More
                    </button>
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

export default BlogList;
