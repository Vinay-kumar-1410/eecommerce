# 🛒 eeCommerce Website

A full-stack eCommerce web application built using **React.js**, **Node.js**, **Express.js**, **MySQL**, and **Sequelize ORM**.

## 📌 Features

- User Registration
- User Login with JWT Authentication
- Product Listing
- Shopping Cart
- Checkout System
- Order History
- Secure Protected Routes
- MySQL Database
- Responsive Product Cards

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js
- Sequelize ORM
- JWT Authentication
- bcryptjs
- dotenv

### Database
- MySQL

---

## 📂 Project Structure

```
eecommerce/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/eecommerce.git
```

---

### Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=eecommerce

JWT_SECRET=MY_TOTAL_SECRET_KEY_123
```

Run backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Database

Create database

```sql
CREATE DATABASE eecommerce;
```

Then Sequelize automatically creates the tables.

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

---

### Products

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/products | Get All Products |
| POST | /api/products | Add Product |

---

### Orders

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/orders | Get My Orders |
| POST | /api/orders | Place Order |

---

## Authentication

JWT Token is stored in Local