import express from "express";
const app = express();
const PORT = 3000;
app.use(express.json());

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    password: "password123",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    password: "password456",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    password: "password789",
  },
];
// get all users
app.get("/users", (req, res) => {
  res.json(users);
});
// get user by id
app.get("/users/:id", (req, res) => {
  const id = +req.params.id;
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});
//post user
app.post("/users", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Missing required fields" });
  const id = Math.max(...users.map((u) => u.id), 0) + 1;
  const newUser = { id, name, email, password };
  users.push(newUser);
  res.status(201).json(newUser);
});
// update user
app.put("/users/:id", (req, res) => {
  const id = +req.params.id;
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });
  const { name, email, password } = req.body;
  user.name = name;
  user.email = email;
  user.password = password;
  res.status(200).json(user);
});
// delete user
app.delete("/users/:id", (req, res) => {
  const id = +req.params.id;
  const userIndex = users.findIndex((u) => u.id === id);
  if (userIndex === -1)
    return res.status(404).json({ message: "User not found" });
  users.splice(userIndex, 1);
  res.status(204).json({ message: "User deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
