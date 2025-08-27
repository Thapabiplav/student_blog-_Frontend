
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CreateBlog from './components/blogs/createBlog';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import BlogList from './components/blogs/BlogList';
import SingleBlog from './components/blogs/SingleBlog';
import EditBlog from './components/blogs/editBlog';
import MyBlogs from './components/blogs/MyBlog';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<BlogList   />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Signup />} />
          <Route path='/create-blog' element={<CreateBlog/>} />
          <Route path="/my-blogs" element={<MyBlogs />} />
           <Route path="/blog/:id" element={<SingleBlog />} />
           <Route path="/edit-page/:id" element={<EditBlog />} />
           
        </Routes>
      </BrowserRouter>


      <ToastContainer
        position="top-right"
        autoClose={3000}
      />
    </>
  );
};

export default App;
