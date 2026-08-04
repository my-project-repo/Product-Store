# 🛍️ Product Store

A modern full-stack **Product Store** application built with **React**, **Node.js**, **Express**, **TypeScript**, **PostgreSQL**, and **Drizzle ORM**. The application allows users to browse products, create and manage listings, leave comments, and securely authenticate using **Clerk**.

---

## 🚀 Features

- 🔐 Secure Authentication with Clerk
- 📦 Create, Update & Delete Products
- 🛒 Browse All Products
- 📄 Product Details Page
- 💬 Comment System
- 👤 User Profiles
- 🎨 Dark & Light Theme Support
- ⚡ RESTful API
- 📱 Responsive Design
- 🗄️ PostgreSQL Database with Drizzle ORM

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- React Router
- Axios
- Tanstack Query
- Tailwind CSS
- DaisyUI
- Clerk Authentication

## Backend

- Node.js
- Express.js
- TypeScript
- Drizzle ORM
- PostgreSQL
- Clerk Backend SDK

---

# 📁 Folder Structure

```text
Product-Store
│
├── Backend
│   ├── src
│   │   ├── controllers
│   │   ├── db
│   │   │   ├── index.ts
│   │   │   ├── queries.ts
│   │   │   └── schema.ts
│   │   ├── middlewares
│   │   ├── routes
│   │   ├── types
│   │   ├── env.ts
│   │   └── server.ts
│   │
│   ├── drizzle.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── Frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── hooks
│   │   ├── lib
│   │   ├── pages
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Getting Started

## Clone the Repository

```bash
git clone https://github.com/<your-username>/Product-Store.git

cd Product-Store
```

---

# 📦 Backend Setup

Navigate to the backend folder.

```bash
cd Backend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file.

```env
PORT=3001

NODE_ENV=development

DATABASE_URL=postgresql://username:password@host/database

CLERK_SECRET_KEY=your_clerk_secret_key

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

FRONTEND_URL=http://localhost:5173
```

Generate Drizzle migrations.

```bash
npx drizzle-kit generate
```

Run migrations.

```bash
npx drizzle-kit migrate
```

Start the backend server.

```bash
npm run dev
```

Backend runs on

```
http://localhost:3001
```

---

# 💻 Frontend Setup

Navigate to the frontend folder.

```bash
cd Frontend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file.

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

VITE_BASE_URL=http://localhost:3001/api
```

Run the frontend.

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🔗 API Endpoints

## Users

| Method | Endpoint |
|---------|----------|
| GET | `/api/users/:id` |
| POST | `/api/users` |

## Products

| Method | Endpoint |
|---------|----------|
| GET | `/api/products` |
| GET | `/api/products/:id` |
| POST | `/api/products` |
| PUT | `/api/products/:id` |
| DELETE | `/api/products/:id` |

## Comments

| Method | Endpoint |
|---------|----------|
| GET | `/api/comments/:productId` |
| POST | `/api/comments` |
| DELETE | `/api/comments/:id` |

---

# 🗄️ Database

The application uses **PostgreSQL** with **Drizzle ORM**.

### Entities

- Users
- Products
- Comments

### Relationships

```text
User
 ├── Products
 └── Comments

Product
 ├── Created By User
 └── Comments
```

---

# 🎨 Frontend Pages

- 🏠 Home Page
- 📄 Product Details
- ➕ Create Product
- ✏️ Edit Product
- 👤 User Profile

---

# 📚 What I Learned

This project helped me gain experience with:

- Full-Stack Development
- React Component Architecture
- REST API Design
- Express.js
- TypeScript
- PostgreSQL
- Drizzle ORM
- Clerk Authentication
- Axios
- CRUD Operations
- Responsive UI Design
- Database Relationships

---

# 🚀 Future Improvements

- 🔍 Product Search
- 🏷️ Categories & Filters
- ❤️ Like/Favorite Products
- 📤 Image Uploads (Cloudinary)
- 📄 Pagination
- 🔔 Notifications
- 🧪 Unit & Integration Testing
- 🐳 Docker Support
- 🚀 CI/CD Pipeline
- 🌐 Deployment

---
