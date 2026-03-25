# 🚀 User Management REST API

A **User Management REST API** built using **Node.js and Express** that supports **CRUD operations**, **search**, and **sorting** functionality.
This project was developed as part of the **BuyerForeSight Backend Engineer Assignment**.

---

# 📌 Features

✅ Get all users
✅ Search users by name
✅ Sort users (ascending/descending)
✅ Get user by ID
✅ Create new user
✅ Update existing user
✅ Delete user
✅ JSON file as database

---

# 🛠 Tech Stack

* Node.js
* Express.js
* CORS
* JSON File (Data Storage)

---

# 📂 Project Structure

```
user-management-api
│
├── server.js
├── users.json
├── package.json
├── package-lock.json
└── README.md
```

---

# ⚙️ Installation & Setup

### 1. Clone Repository

```
git clone https://github.com/your-username/user-management-api.git
```

### 2. Navigate to Project

```
cd user-management-api
```

### 3. Install Dependencies

```
npm install
```

### 4. Run Server

```
npx nodemon server.js
```

Server will start at:

```
http://localhost:5000
```

---

# 📡 API Endpoints

## Get All Users

```
GET /users
```

Example:

```
http://localhost:5000/users
```

---

## Search Users

```
GET /users?search=Leanne
```

Example:

```
http://localhost:5000/users?search=Leanne
```

---

## Sort Users

```
GET /users?sort=name&order=asc
```

Example:

```
http://localhost:5000/users?sort=name&order=asc
```

---

## Get User by ID

```
GET /users/:id
```

Example:

```
http://localhost:5000/users/1
```

---

## Create User

```
POST /users
```

Example Body:

```
{
  "name": "Karthika",
  "email": "karthika@gmail.com",
  "phone": "9999999999",
  "company": "BuyerForeSight"
}
```

---

## Update User

```
PUT /users/:id
```

---

## Delete User

```
DELETE /users/:id
```

---

# 📊 Example Response

```
[
  {
    "id": 1,
    "name": "Leanne Graham",
    "email": "leanne@gmail.com",
    "phone": "1234567890",
    "company": "ABC Pvt Ltd"
  }
]
```

---

# 🎯 Assignment Requirements Covered

✔ GET /users
✔ GET /users/:id
✔ POST /users
✔ PUT /users/:id
✔ DELETE /users/:id
✔ Search functionality
✔ Sorting functionality

---

# 👩‍💻 Author

D Karthika

---
