🏡 Mini Property Listing Platform
--------------------------------

A simplified property listing platform built with Next.js (frontend) and Node.js + Express + MongoDB (backend).
Users can browse properties, view details, and admins can log in to add new listings.

================================
Features
================================
- View all properties (cards with image, title, price, location).
- View property details on a dedicated page.
- Admin panel (protected) to add new properties.
- JWT authentication for admin routes.
- Search, filter by price & location.
- Responsive UI with TailwindCSS.

================================
Tech Stack
================================
Frontend: Next.js 14, TailwindCSS
Backend: Node.js, Express.js, MongoDB (Mongoose)
Auth: JWT (JSON Web Token)
Database: MongoDB Atlas or local MongoDB

================================
Project Structure
================================
housing-ecommerce/
  ├── frontend/    -> Next.js (client)
  └── backend/     -> Node.js + Express (server)

================================
Setup Instructions
================================

1. Clone Repository
   git clone https://github.com/your-username/housing-ecommerce.git
   cd housing-ecommerce

2. Backend Setup
   cd backend
   npm install

   Create a .env file in backend/ with:
   MONGO_URI=mongodb://127.0.0.1:27017/housing
   JWT_SECRET=your_jwt_secret
   PORT=5000

   Seed the database with dummy properties:
   node seed.js

   Start backend server:
   npm start

   Backend will run at: http://localhost:5000

3. Frontend Setup
   cd ../frontend
   npm install

   Run the development server:
   npm run dev

   Frontend will run at: http://localhost:3000

================================
Admin Credentials
================================
Email: admin@test.com
Password: admin123

================================
Testing
================================
- Open http://localhost:3000
- Browse properties on Home / Marketplace
- Login via /admin/login (once implemented) to add properties.

================================
Deployment (Optional)
================================
Frontend -> Vercel
Backend -> Render / Railway
Database -> MongoDB Atlas

================================
Notes
================================
- If you face CORS issues, ensure cors() is enabled in backend/server.js.
- MongoDB must be installed locally (brew services start mongodb-community) or use MongoDB Atlas.

--------------------------------
👨‍💻 Built with love for learning full-stack development.
