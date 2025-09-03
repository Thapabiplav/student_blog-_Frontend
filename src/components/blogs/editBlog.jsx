import React, { useState, useEffect } from "react";
import Navbar from "../navabar/Navbar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";
import { apiAuth } from "../http";


const EditBlog = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [data, setData] = useState({
    title: "",
    description: "",
    img: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch existing blog
  const fetchBlog = async () => {
    try {
      const res = await apiAuth.get(`/blog/${id}`);
      const blog = res.data.data;
      setData({ title: blog.title, description: blog.description, img: null });
      if (blog.img) setPreview(`http://localhost:4000/storage/${blog.img}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch blog");
      navigate("/");
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img" && files.length > 0) {
      setData((prev) => ({ ...prev, img: files[0] }));
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.title || !data.description) {
      return toast.error("Please provide title and description");
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      if (data.img) formData.append("img", data.img);

      const res = await apiAuth.patch(`/blog/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message || "Blog updated successfully 🎉");
      navigate(`/blog/${id}`); 
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-r from-yellow-50 to-yellow-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
          <div className="bg-white shadow-2xl rounded-3xl px-10 py-12 sm:px-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-yellow-600">
                Edit Blog
              </h2>
              <p className="mt-2 text-gray-600">
                Update your blog details and save changes.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Blog Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={data.title}
                  onChange={handleChange}
                  required
                  className="mt-2 block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 shadow-sm transition duration-200"
                  placeholder="Enter your blog title"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={data.description}
                  onChange={handleChange}
                  required
                  className="mt-2 block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 shadow-sm transition duration-200"
                  placeholder="Write something amazing..."
                  rows={6}
                ></textarea>
              </div>

              <div>
                <label htmlFor="img" className="block text-sm font-medium text-gray-700 mb-1">
                  Upload Image
                </label>
                <input
                  type="file"
                  id="img"
                  name="img"
                  onChange={handleChange}
                  className="block w-full text-gray-600"
                />
                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    className="mt-4 w-full h-64 object-cover rounded-xl shadow-md border border-gray-200"
                  />
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 disabled:opacity-50 transition duration-200"
              >
                {loading ? "Updating..." : "Update Blog"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditBlog;
