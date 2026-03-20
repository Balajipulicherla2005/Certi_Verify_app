CertiVerify App – Frontend:

CertVerify App is the frontend web application for the Certificate Verification System.
It allows admins to create, manage, and verify internship certificates, and users to verify certificates using a certificate ID.

The frontend communicates with the CertVerify API backend.

Tech Stack:

React

React Router

Context API

HTML2Canvas

jsPDF

CSS

Axios / Fetch API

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
│   │   │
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
│   ├── App.css
│   ├── index.js
│   │
│   └── .env
│
├── package.json
└── README.md

Features:
Admin Features

Admin login & signup

Create certificates manually

Upload certificates using Excel

Revoke or activate certificates

Delete certificates

View all certificate records

Certificate Features:

Auto-generated Certificate ID

Certificate verification by ID

Download certificate as PDF

Certificate preview UI

Security:

Protected admin routes

Authentication using Context API

Secure API communication
