# 🌍 Tour Ticket Booking System - Full Stack MERN Application

A comprehensive tour booking platform built with MongoDB, Express.js, React (Vite), and Node.js.

## 🚀 Features

### User Features
- **Authentication**: JWT-based register/login with role-based access (User/Admin)
- **Tour Browsing**: Search, filter by destination, price, duration, difficulty, and category
- **Tour Details**: View comprehensive tour information, reviews, ratings, and itineraries
- **Booking System**: 
  - Select travelers and dates
  - Live price calculation
  - Coupon code support
  - PDF ticket generation (downloadable)
- **Wishlist**: Save favorite tours
- **Booking History**: Track all bookings with status updates
- **Dark Mode**: Toggle between light and dark themes

### Admin Features
- **Dashboard**: Overview with revenue, bookings, users, and tours statistics
- **Tour Management**: Full CRUD operations for tours
- **Category & Destination Management**: Organize tours by categories and destinations
- **Booking Management**: View all bookings and update statuses
- **User Management**: View and manage user accounts
- **Coupon Management**: Create and manage discount coupons

## 📋 Prerequisites

- Node.js v18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## 🛠️ Installation & Setup

### 1. Clone or Navigate to Project Directory

```bash
cd /app
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file with your MongoDB connection
# Default values:
# PORT=5001
# MONGO_URL=mongodb://localhost:27017
# DB_NAME=tour_booking_db
# JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
# JWT_EXPIRE=7d

# Seed the database with sample data
npm run seed

# Start backend server
npm run dev
```

Backend will run on: `http://localhost:5001`

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

Frontend will run on: `http://localhost:3001`

## 🗄️ Database Seeding

The seed script creates:
- **1 Admin User**: `admin@tour.com` / `Admin123!`
- **6 Categories**: Adventure, Beach, Cultural, Wildlife, City Tours, Cruise
- **10 Destinations**: Bali, Paris, Tokyo, New York, Maldives, Dubai, Rome, Kenya, Iceland, Bangkok
- **20 Tour Packages**: Comprehensive tours with images, itineraries, reviews
- **3 Sample Coupons**: 
  - `WELCOME10` - 10% off (min $500)
  - `SUMMER25` - 25% off (min $1500)
  - `EARLY50` - 50% off (min $2000)

To reseed the database:
```bash
cd backend
npm run seed
```

## 🔑 Demo Credentials

**Admin Account:**
- Email: `admin@tour.com`
- Password: `Admin123!`

**Test User:**
Create your own account via the registration page.

## 📁 Project Structure

```
/app/
├── backend/                 # Express.js Backend
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── models/             # Mongoose models
│   │   ├── User.js
│   │   ├── Tour.js
│   │   ├── Booking.js
│   │   ├── Review.js
│   │   ├── Category.js
│   │   ├── Destination.js
│   │   └── Coupon.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── tours.js
│   │   ├── bookings.js
│   │   ├── reviews.js
│   │   ├── admin.js
│   │   ├── coupons.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js         # JWT authentication
│   ├── utils/
│   │   └── seed.js         # Database seeding
│   ├── server.js           # Express server
│   ├── package.json
│   └── .env
│
├── frontend/               # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TourCard.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Tours.jsx
│   │   │   ├── TourDetail.jsx
│   │   │   ├── Booking.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   ├── Wishlist.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── pdfGenerator.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── vercel.json             # Vercel deployment config
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Tours
- `GET /api/tours` - Get all tours (with filters)
- `GET /api/tours/:id` - Get single tour
- `POST /api/tours` - Create tour (Admin only)
- `PUT /api/tours/:id` - Update tour (Admin only)
- `DELETE /api/tours/:id` - Delete tour (Admin only)

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings/my-bookings` - Get user bookings (Protected)
- `GET /api/bookings/:id` - Get single booking (Protected)
- `GET /api/bookings` - Get all bookings (Admin only)
- `PUT /api/bookings/:id/status` - Update booking status (Admin only)

### Reviews
- `POST /api/reviews` - Create review (Protected)
- `GET /api/reviews/tour/:tourId` - Get tour reviews
- `DELETE /api/reviews/:id` - Delete review (Protected)

### Wishlist
- `POST /api/users/wishlist/:tourId` - Toggle tour in wishlist (Protected)
- `GET /api/users/wishlist` - Get user wishlist (Protected)

### Coupons
- `POST /api/coupons/validate` - Validate coupon (Protected)
- `GET /api/coupons` - Get all coupons (Admin only)
- `POST /api/coupons` - Create coupon (Admin only)
- `PUT /api/coupons/:id` - Update coupon (Admin only)
- `DELETE /api/coupons/:id` - Delete coupon (Admin only)

### Admin
- `GET /api/admin/stats` - Get dashboard statistics (Admin only)
- `GET /api/admin/users` - Get all users (Admin only)
- `DELETE /api/admin/users/:id` - Delete user (Admin only)
- `GET /api/admin/categories` - Get all categories
- `POST /api/admin/categories` - Create category (Admin only)
- `PUT /api/admin/categories/:id` - Update category (Admin only)
- `DELETE /api/admin/categories/:id` - Delete category (Admin only)
- `GET /api/admin/destinations` - Get all destinations
- `POST /api/admin/destinations` - Create destination (Admin only)
- `PUT /api/admin/destinations/:id` - Update destination (Admin only)
- `DELETE /api/admin/destinations/:id` - Delete destination (Admin only)

## 🎨 Tech Stack

### Frontend
- **React 18.2** - UI library
- **Vite 5.0** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **Sonner** - Toast notifications
- **jsPDF** - PDF generation for tickets
- **date-fns** - Date manipulation

### Backend
- **Node.js** - JavaScript runtime
- **Express.js 4.18** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose 8.0** - ODM for MongoDB
- **JWT (jsonwebtoken)** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 🚢 Deployment (Vercel Ready)

This project is configured for Vercel deployment with the included `vercel.json`.

### Deploy to Vercel:

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Configure environment variables in Vercel dashboard:
   - `MONGO_URL` - Your MongoDB connection string
   - `DB_NAME` - Database name
   - `JWT_SECRET` - Your JWT secret key
   - `JWT_EXPIRE` - Token expiration (e.g., 7d)

## 🧪 Testing the Application

### 1. Test Backend API
```bash
# Health check
curl http://localhost:5001/api/health

# Get all tours
curl http://localhost:5001/api/tours

# Login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@tour.com","password":"Admin123!"}'
```

### 2. Test Frontend
1. Open browser: `http://localhost:3001`
2. Navigate through pages
3. Try login with admin credentials
4. Browse tours and test booking flow

## 🌟 Key Features Highlights

### Advanced Filtering
- Search by tour name
- Filter by category, destination, price range, duration, difficulty
- Sort by price, rating, duration, or date

### Coupon System
- Apply discount coupons during checkout
- Real-time validation
- Automatic price calculation

### PDF Ticket Generation
- Download professional booking tickets
- Includes QR code placeholder
- Complete booking details

### Responsive Design
- Mobile-first approach
- Works seamlessly on all devices
- Dark mode support

### Admin Dashboard
- Real-time statistics
- Recent bookings overview
- Quick action buttons
- Revenue tracking

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Protected routes with middleware
- Role-based access control (User/Admin)
- Input validation
- CORS configuration

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify .env configuration
- Check port 5001 is available

### Frontend won't start
- Run `npm install` in frontend directory
- Check port 3001 is available
- Verify backend is running

### Database connection issues
- Ensure MongoDB is running
- Check MONGO_URL in .env
- For MongoDB Atlas, whitelist your IP

## 📝 License

MIT License

## 👥 Support

For issues or questions, please check the code comments or create an issue in the repository.

---

**Built with ❤️ using MERN Stack**
