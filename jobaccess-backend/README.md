# JobAccess Backend API

Production-ready backend for JobAccess - Inclusive Job Portal for Disabled People.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Compass (local installation)
- Git

### Installation

1. **Clone and setup:**
```bash
cd jobaccess-backend
npm install
```

2. **Environment setup:**
```bash
cp .env.example .env
```

3. **Configure MongoDB:**
   - Open MongoDB Compass
   - Connect to: `mongodb://127.0.0.1:27017`
   - Create database: `jobaccess`

4. **Start development server:**
```bash
npm run dev
```

Server runs on: `http://localhost:5000`

## 📁 Project Structure

```
jobaccess-backend/
├── src/
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User with disability awareness
│   │   ├── Job.js               # Jobs with accessibility features
│   │   ├── Resume.js            # JSON-based resume storage
│   │   └── Company.js           # Company accessibility ratings
│   ├── routes/
│   │   ├── auth.routes.js       # Authentication endpoints
│   │   ├── job.routes.js        # Job CRUD + recommendations
│   │   ├── resume.routes.js     # Resume management
│   │   ├── company.routes.js    # Company ratings
│   │   └── admin.routes.js      # Admin dashboard
│   ├── controllers/
│   │   ├── auth.controller.js   # Auth logic
│   │   ├── job.controller.js    # Job management
│   │   ├── resume.controller.js # Resume operations
│   │   ├── company.controller.js# Company management
│   │   └── admin.controller.js  # Admin functions
│   ├── middleware/
│   │   ├── auth.middleware.js   # JWT protection
│   │   └── role.middleware.js   # Role-based access
│   ├── utils/
│   │   └── recommendation.js    # AI job matching
│   └── app.js                   # Express app setup
├── server.js                    # Entry point
├── .env.example                 # Environment template
└── package.json
```

## 🔐 Authentication

### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "disabilityType": "Visual impairment",
  "accessibilityNeeds": ["Screen reader compatible", "Remote work"]
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

## 💼 Job Management

### Get All Jobs
```http
GET /api/jobs?page=1&limit=10&jobType=Remote&accessibilityFeatures=Remote work
```

### Get Recommended Jobs (AI-Powered)
```http
GET /api/jobs/recommended
Authorization: Bearer <token>
```

### Create Job (Admin Only)
```http
POST /api/jobs
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "title": "Frontend Developer",
  "company": "TechCorp",
  "description": "Build accessible web applications",
  "requirements": ["React", "JavaScript"],
  "skillsRequired": ["React", "Accessibility"],
  "jobType": "Remote",
  "location": "Remote",
  "salaryRange": "$70,000 - $90,000",
  "accessibilityFeatures": ["Remote work", "Screen reader compatible"]
}
```

## 📄 Resume Management

### Create/Update Resume
```http
POST /api/resumes
Authorization: Bearer <token>
Content-Type: application/json

{
  "personalInfo": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  },
  "skills": [
    {"name": "React", "level": "Advanced"},
    {"name": "JavaScript", "level": "Expert"}
  ],
  "experience": [
    {
      "title": "Frontend Developer",
      "company": "Tech Inc",
      "startDate": "2022-01-01",
      "current": true,
      "description": "Built accessible web applications"
    }
  ],
  "accommodations": "Requires screen reader compatible workspace"
}
```

## 🏢 Company Ratings

### Get Companies with Filters
```http
GET /api/companies?accessibilityFeatures=Wheelchair Accessible&minRating=4
```

### Add Company Review
```http
POST /api/companies/:id/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent accessibility features",
  "accessibilityAspects": [
    {"aspect": "Wheelchair Access", "rating": 5},
    {"aspect": "Screen Reader Support", "rating": 4}
  ]
}
```

## 🤖 AI Recommendation Engine

The system includes a rule-based job recommendation engine that matches:

- **Accessibility Needs**: Matches user's accessibility requirements with job features
- **Disability Type**: Suggests jobs suitable for specific disability types
- **Remote Preferences**: Prioritizes remote work for users who need it
- **Location Matching**: Considers geographic preferences

### Algorithm Weights:
- Accessibility Match: 40%
- Disability Type Match: 30%
- Remote Work Preference: 20%
- Location Match: 10%

## 👨‍💼 Admin Features

### Dashboard Statistics
```http
GET /api/admin/dashboard
Authorization: Bearer <admin_token>
```

### User Management
```http
GET /api/admin/users?page=1&disabilityType=Visual impairment
PUT /api/admin/users/:id/role
DELETE /api/admin/users/:id
```

### Job Applications Management
```http
GET /api/admin/jobs/:id/applications
PUT /api/admin/jobs/:jobId/applications/:applicantId/status
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt with salt rounds
- **Role-Based Access**: User/Admin permissions
- **Input Validation**: express-validator middleware
- **CORS Protection**: Configured for frontend domain
- **Error Handling**: Centralized error management

## 🗄️ Database Schema

### User Model
- Disability-aware fields
- Accessibility needs array
- Role-based permissions
- Secure password storage

### Job Model
- Accessibility features tracking
- Application management
- Search indexing
- Admin controls

### Resume Model
- Structured JSON format
- Accommodation fields
- Privacy controls
- Version tracking

### Company Model
- Accessibility ratings
- Feature tracking
- Review system
- Statistics aggregation

## 📊 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "count": 10,
  "total": 100
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ]
}
```

## 🚀 Deployment

### Environment Variables
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/jobaccess
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### Production Setup
```bash
npm install --production
npm start
```

## 🧪 Testing

### Health Check
```http
GET /api/health
```

Expected Response:
```json
{
  "success": true,
  "message": "JobAccess API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 📈 Performance Features

- **Database Indexing**: Optimized queries
- **Pagination**: Efficient data loading
- **Caching Ready**: Structured for Redis integration
- **Error Logging**: Comprehensive error tracking
- **Request Validation**: Input sanitization

## 🤝 Integration with Frontend

This backend is designed to work seamlessly with the JobAccess React frontend:

- **CORS Configured**: Allows frontend requests
- **JSON API**: RESTful endpoints
- **Authentication**: JWT tokens for session management
- **File Upload Ready**: Base64 image support for resumes
- **Real-time Ready**: Structured for WebSocket integration

## 📞 Support

For technical support or questions:
- Check API health: `GET /api/health`
- Review error logs in console
- Verify MongoDB connection
- Confirm environment variables

---

**Built with accessibility and inclusion at its core** ♿️