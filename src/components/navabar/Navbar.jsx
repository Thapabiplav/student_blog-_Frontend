import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login")
  };

  return (
    <>
      <header className="sticky inset-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-6xl gap-8 px-6 transition-all duration-200 ease-in-out lg:px-12 py-4">
          <div className="relative flex items-center">
            <Link to="/">
              <h1 className="text-2xl font-bold text-red-600">
                Student Blog Management System
              </h1>
            </Link>
          </div>
          <div className="flex-grow" />


          <div className="hidden items-center justify-center gap-6 md:flex">
            {!token ? (
              <>
                <Link
                  to="/register"
                  className="font-dm text-sm font-medium text-slate-700"
                >
                  Register
                </Link>
                <Link
                  to="/login"
                  className="rounded-md bg-gradient-to-br from-green-600 to-emerald-400 px-3 py-1.5 font-dm text-sm font-medium text-white shadow-md shadow-green-400/50 transition-transform duration-200 ease-in-out hover:scale-[1.03]"
                >
                  Login
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/create-blog"
                  className="font-dm text-sm font-medium text-slate-700"
                >
                  Create Blog
                </Link>
                <Link
                  to="/my-blogs"
                  className="font-dm text-sm font-medium text-slate-700"
                >
                  View My Blogs
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-md bg-red-600 px-3 py-1.5 font-dm text-sm font-medium text-white shadow-md shadow-red-400/50 transition-transform duration-200 ease-in-out hover:scale-[1.03]"
                >
                  Logout
                </button>
              </>
            )}
          </div>

 
          <div className="relative flex items-center justify-center md:hidden">
            <button type="button">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
                className="h-6 w-auto text-slate-900"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
