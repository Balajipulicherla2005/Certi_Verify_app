CertVerify App (Frontend):

CertVerify App is the React frontend for the Certificate Verification System.
It allows administrators to manage certificates and users to verify certificates easily.


The system supports:

Admin authentication
Certificate generation
Excel student upload
Certificate verification
Certificate PDF download
Tech Stack


Frontend built using:

React
React Router
Context API
HTML2Canvas
jsPDF
Axios
CSS

Project Structure:

CERTI_VERIFY_APP
│
├── public
│   └── index.html
│
├── src
│   │
│   ├── components
│   │   ├── CertificatePreview.jsx
│   │   ├── CertificatePreview.css
│   │   ├── ManualAddForm.jsx
│   │   ├── ManualAddForm.css
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── ProtectedRoute.jsx
│   │   └── utils
│   │       └── studentStore.js
│   │
│   ├── context
│   │   └── AuthContext.jsx
│   │
│   ├── pages
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminDashboard.css
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Signup.jsx
│   │   ├── Signup.css
│   │   ├── UserDashboard.jsx
│   │   └── UserDashboard.css
│   │
│   ├── services
│   │   └── api.js
│   │
│   ├── App.jsx
│   └── index.js
│
├── .env
├── package.json
└── README.md

Features:

Admin Features
Admin login / signup
Upload student data using Excel
Add student manually
Activate / revoke certificates
Delete certificates
View certificates
User Features
Verify certificate using certificate ID
View certificate
Download certificate as PDF
Environment Variables

Create a .env file in the root of the frontend project.

Example:

REACT_APP_API_URL=http://localhost:5002/api

This connects the frontend to the backend API.

How to Run the Project
1️. Install Node.js

Download and install Node.js:

https://nodejs.org

Check installation:

node -v
npm -v

2️. Install Dependencies:

Go to your frontend folder:

cd CERTI_VERIFY_APP

Install packages:

npm install
3️. Start the Frontend Server

Run:

npm start

The app will start at:

http://localhost:3000
