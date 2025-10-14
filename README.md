# Student Blog Management System - Frontend

A modern React.js frontend application for managing student blogs with authentication, CRUD operations, and responsive design.

## 🚀 Features

- **User Authentication**: Login and registration with JWT tokens
- **Blog Management**: Create, read, update, delete blogs
- **Image Upload**: Upload and display images for blogs
- **Comment System**: Add and view comments on blogs
- **Responsive Design**: Mobile-first responsive UI
- **Protected Routes**: JWT-based route protection
- **Modern UI**: Clean, modern interface with Tailwind CSS

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Backend API running on `http://localhost:4000`

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd student_blog-_Frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 🏗️ Project Structure

```
student_blog-_Frontend/
├── public/
│   └── vite.svg           # Vite logo
├── src/
│   ├── App.jsx            # Main App component
│   ├── App.css            # Global styles
│   ├── main.jsx           # Application entry point
│   ├── index.css          # Base styles
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.jsx      # Login component
│   │   │   └── Signup.jsx     # Registration component
│   │   ├── blogs/
│   │   │   ├── BlogList.jsx   # List all blogs
│   │   │   ├── CreateBlog.jsx # Create new blog
│   │   │   ├── editBlog.jsx   # Edit blog
│   │   │   ├── MyBlog.jsx     # User's blogs
│   │   │   └── SingleBlog.jsx # View single blog
│   │   ├── http/
│   │   │   └── index.js       # Axios configuration
│   │   └── navabar/
│   │       └── Navbar.jsx     # Navigation component
│   └── assets/
│       └── react.svg       # React logo
├── package.json           # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── eslint.config.js      # ESLint configuration
```

## 🎨 Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Toastify** - Toast notifications
- **Tailwind CSS** - Utility-first CSS framework

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔗 API Integration

The frontend communicates with the backend API through:

### HTTP Configuration

- **Base URL**: `http://localhost:4000`
- **Authentication**: JWT tokens stored in localStorage
- **Interceptors**: Automatic token attachment for protected routes

### API Endpoints Used

- `POST /login` - User authentication
- `POST /register` - User registration
- `GET /blog` - Fetch all blogs
- `POST /blog` - Create new blog
- `PATCH /blog/:id` - Update blog
- `DELETE /blog/:id` - Delete blog
- `GET /blog/user` - Get user's blogs
- `GET /blog/:id` - Get single blog
- `POST /comments` - Add comment

## 🎯 Key Components

### Authentication Components

- **Login.jsx**: User login form with validation
- **Signup.jsx**: User registration form

### Blog Components

- **BlogList.jsx**: Display all public blogs
- **MyBlog.jsx**: User's personal blog dashboard
- **CreateBlog.jsx**: Create new blog with image upload
- **editBlog.jsx**: Edit existing blog
- **SingleBlog.jsx**: View individual blog with comments

### Utility Components

- **Navbar.jsx**: Navigation bar with authentication state
- **http/index.js**: Axios configuration with interceptors

## 🔐 Authentication Flow

1. **Login/Register**: User submits credentials
2. **Token Storage**: JWT token saved to localStorage
3. **Protected Routes**: Token automatically attached to API calls
4. **Logout**: Token removed from localStorage

### Example Authentication Usage

```javascript
// Login
const response = await API.post("/login", { email, password });
localStorage.setItem("token", response.data.token);

// Protected API call
const response = await apiAuth.get("/blog/user");
```

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Modern Interface**: Clean, professional design
- **Toast Notifications**: User feedback for actions
- **Loading States**: Visual feedback during API calls
- **Form Validation**: Client-side validation
- **Image Preview**: Preview uploaded images

## 🚀 Development

### Local Development

1. Ensure backend is running on `http://localhost:4000`
2. Start frontend development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser

### Environment Configuration

Update API base URL in `src/components/http/index.js`:

```javascript
export const API = axios.create({
  baseURL: "http://localhost:4000", // Change for production
});
```

## 🏗️ Build and Deployment

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deployment Options

- **Vercel**: Connect GitHub repository
- **Netlify**: Drag and drop build folder
- **AWS S3**: Upload build files
- **Heroku**: Use buildpacks

## 🔧 Configuration

### Vite Configuration

```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
```

### Tailwind Configuration

Tailwind CSS is configured for utility-first styling with custom components.

## 🧪 Testing

Test the application by:

1. **User Registration**: Create new account
2. **User Login**: Authenticate with credentials
3. **Blog Creation**: Create blogs with images
4. **Blog Management**: Edit and delete blogs
5. **Comment System**: Add comments to blogs

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Network Errors**: Toast notifications for API failures
- **Validation Errors**: Form validation with user feedback
- **Authentication Errors**: Automatic logout on token expiry
- **File Upload Errors**: Image upload validation

## 📱 Responsive Design

- **Mobile**: Optimized for mobile devices
- **Tablet**: Responsive grid layouts
- **Desktop**: Full-featured desktop experience

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure backend CORS is configured
2. **API Connection**: Verify backend is running on port 4000
3. **Authentication**: Check JWT token in localStorage
4. **Image Upload**: Verify file size and format
5. **Build Errors**: Clear node_modules and reinstall

### Getting Help

- Check browser console for errors
- Verify network requests in DevTools
- Ensure backend API is running
- Check localStorage for authentication token
