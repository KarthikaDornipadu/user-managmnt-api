# 🚀 User Management REST API

This project is a User Management REST API built using Node.js and Express.
It allows users to view, search, add, update, and delete user data.
The data is stored in a JSON file, and the API is deployed using Render for live access.

---

# 🌐 Live API

Base URL:

https://user-management-api-9jpr.onrender.com

---

# 📌 Features

* Get all users
* Search users
* Sort users
* Get user by ID
* Create new user
* Update user
* Delete user
* JSON file storage

---

# 🛠 Tech Stack

* Node.js
* Express.js
* JSON File Storage
* CORS

---

# 📂 Project Structure

```
user-management-api
│
├── server.js
├── users.json
├── package.json
└── README.md
```

---

# ⚙️ Installation

Clone repository

```
git clone https://github.com/your-username/user-management-api.git
```

Navigate to project

```
cd user-management-api
```

Install dependencies

```
npm install
```

Run server

```
npx nodemon server.js
```

Server runs on:

```
http://localhost:5000
```

---

# 📡 API Endpoints & How to See Output

## 1. Get All Users

### Endpoint

```
GET /users
```

### Live URL

https://user-management-api-9jpr.onrender.com/users

### Output Example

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

## 2. Search Users

### Endpoint

```
GET /users?search=Leanne
```

### Live URL

https://user-management-api-9jpr.onrender.com/users?search=Leanne

### Output

Returns filtered user list

---

## 3. Sort Users

### Endpoint

```
GET /users?sort=name&order=asc
```

### Live URL

https://user-management-api-9jpr.onrender.com/users?sort=name&order=asc

---

## 4. Get User By ID

### Endpoint

```
GET /users/:id
```

### Example

https://user-management-api-9jpr.onrender.com/users/1

---

# ➕ Add New User (POST)

To add a new user, use **Postman** or **Thunder Client**

### Endpoint

```
POST /users
```

### URL

https://user-management-api-9jpr.onrender.com/users

### Request Body

```
{
 "name": "Karthika",
 "email": "karthika@gmail.com",
 "phone": "9999999999",
 "company": "BuyerForeSight"
}
```

### Output

```
{
 "id": 1742900000000,
 "name": "Karthika",
 "email": "karthika@gmail.com",
 "phone": "9999999999",
 "company": "BuyerForeSight"
}
```

---

# ✏️ Update User

```
PUT /users/:id
```

Example:

```
https://user-management-api-9jpr.onrender.com/users/1
```

---

# ❌ Delete User

```
DELETE /users/:id
```

Example:

```
https://user-management-api-9jpr.onrender.com/users/1
```

---

# ✅ Assignment Requirements Covered

* GET /users
* GET /users/:id
* POST /users
* PUT /users/:id
* DELETE /users/:id
* Search
* Sort

---

# 🚀 Deployment

Backend deployed using **Render**

Live API:

https://user-management-api-9jpr.onrender.com/users

---

# 👩‍💻 Author

D Karthika


---


