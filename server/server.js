const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());          // React se request allow
app.use(express.json()); // JSON data read

// 🔐 Login API
app.get("/", (req,res)=> {
  res.send("Server is running");
})
app.get("/login",(req,res)=>{
  res.send("Login API Working");
});
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "123") {
    res.json({ success: true, message: "Login successful" });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
