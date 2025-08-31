# LMS Backend API

A comprehensive Learning Management System (LMS) backend built with Node.js, Express, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access
- **Course Management**: Create, update, delete, and manage courses
- **File Upload**: Image and video uploads via Cloudinary
- **Enrollment System**: Student course enrollment and progress tracking
- **Rating & Reviews**: Course rating and review system
- **Analytics Dashboard**: Comprehensive analytics for educators
- **User Management**: Profile management and user statistics

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   MONGODB_URI=mongodb://localhost:27017/lms-database
   JWT_SECRET=your-super-secret-jwt-key-here
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all published courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course (educator only)
- `PUT /api/courses/:id` - Update course (educator only)
- `DELETE /api/courses/:id` - Delete course (educator only)
- `GET /api/courses/educator/my-courses` - Get educator's courses
- `POST /api/courses/:courseId/enroll` - Enroll in course
- `GET /api/courses/enrolled/my-courses` - Get enrolled courses
- `PUT /api/courses/:courseId/progress/:lectureId` - Update progress
- `POST /api/courses/:courseId/rate` - Rate course
- `GET /api/courses/:courseId/analytics` - Get course analytics

### Dashboard
- `GET /api/dashboard` - Get educator dashboard data
- `GET /api/dashboard/course/:courseId` - Get course analytics
- `GET /api/dashboard/course/:courseId/students` - Get enrolled students

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change password
- `DELETE /api/users/account` - Delete account
- `GET /api/users/stats` - Get user statistics

## Models

### User
- Basic user information (name, email, password)
- Role-based access (student/educator)
- Profile image and bio

### Course
- Course details (title, description, price, discount)
- Course content (chapters and lectures)
- Enrollment tracking
- Rating and reviews

### Enrollment
- Student-course relationship
- Progress tracking
- Completion status

## Middleware

- **Authentication**: JWT token verification
- **File Upload**: Multer configuration for file uploads
- **CORS**: Cross-origin resource sharing configuration

## File Upload

The system supports file uploads via Cloudinary:
- Course thumbnails
- Profile images
- Video content (via URLs)

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
- Role-based access control

## Database

MongoDB with Mongoose ODM:
- User collection
- Course collection
- Enrollment collection

## Development

- **Hot Reload**: Nodemon for development
- **Error Handling**: Comprehensive error handling
- **Logging**: Console logging for debugging
- **Validation**: Input validation and sanitization
