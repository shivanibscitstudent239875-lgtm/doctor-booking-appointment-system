Appointment Booking System

 Project Overview

A full-stack Appointment Booking System that allows users to book doctor appointments online. The platform supports user authentication, doctor management, appointment scheduling, and secure payment handling.

 Features

 User Features

* User Registration & Login (JWT Authentication)
* Browse Doctors by Specialization
* Book & Cancel Appointments
* Secure Online Payment Integration 💳
* Forgot & Reset Password 🔐
* View Appointment History
* Profile Management



Doctor Features

* Secure Login
* View & Manage Appointments
* Update Profile Details
* Dashboard with appointment stats


 
 Admin Features

* Add / Remove / Update Doctors
* Manage All Appointments
* View Platform Analytics
* Control Users & Doctors



 Tech Stack

### Frontend:

* React.js
* Tailwind CSS

### Backend:

* Node.js
* Express.js

### Database:

* MongoDB

### Authentication:

* JWT (JSON Web Token)

### Payment Integration:

* Razorpay / Stripe

### Other Tools:

* Cloudinary (Image Upload)
* Nodemailer (for Password Reset Emails)



Project Structure

```id="fs9bzo"
appointment_booking_system/
│
├── frontend/      # User Interface
├── admin/         # Admin Panel
├── backend/       # Server & API
│
└── README.md
```

---

 Installation & Setup

 Clone the repository

```id="ghkq0i"
git clone https://github.com/your-username/your-repo-name.git
```

Install dependencies

 Frontend

```id="eqog4d"
cd frontend
npm install
npm run dev
```

 Admin Panel

```id="5yoyq2"
cd admin
npm install
npm run dev
```

Backend

```id="k52psh"
cd backend
npm install
npm start
```

---

 Environment Variables

Create a `.env` file in backend folder:

```id="9nhnlh"
MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_secret

# Payment Gateway
RAZORPAY_KEY_ID=your_key
RAZORPAY_SECRET=your_secret

# Email Service (Forgot Password)
EMAIL_USER=your_email
EMAIL_PASS=your_password
```

 



