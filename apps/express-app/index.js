import express from "express";

const app = express();
const PORT = process.env.PORT || 3010;

app.get("/", (req, res) => {
  res.send("Hello from Express.js!");
});

app.listen(PORT, () => {
  console.log(`Express API running on http://localhost:${PORT}`);
});

export default app;