const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const filePath = "./users.json";

const getUsers = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const saveUsers = (users) => {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
};

// GET Users
app.get("/users", (req, res) => {
  let users = getUsers();
  const { search, sort, order } = req.query;

  if (search) {
    users = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sort) {
    users.sort((a, b) => {
      if (order === "desc") {
        return b[sort].localeCompare(a[sort]);
      }
      return a[sort].localeCompare(b[sort]);
    });
  }

  res.json(users);
});

// GET user by ID
app.get("/users/:id", (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// POST user
app.post("/users", (req, res) => {
  const users = getUsers();

  const newUser = {
    id: Date.now(),
    ...req.body
  };

  users.push(newUser);
  saveUsers(users);

  res.status(201).json(newUser);
});

// PUT user
app.put("/users/:id", (req, res) => {
  let users = getUsers();
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    ...users[index],
    ...req.body
  };

  saveUsers(users);

  res.json(users[index]);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  let users = getUsers();

  users = users.filter(u => u.id != req.params.id);

  saveUsers(users);

  res.json({ message: "User deleted successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});