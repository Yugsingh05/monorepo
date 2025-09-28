import express from "express";
import { prisma } from "db/client";

const app = express();

app.use(express.json());


app.get("/users", async (req, res) => {
 try {
     const users = await prisma.user.findMany();
     res.json(users);
 } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
 }
});


app.post("/users", async (req, res) => {
  try {

    const user = await prisma.user.create({ data: { username:Date.now().toString(), password:Date.now().toString() } });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});
app.listen(3005, () => {
  console.log("Server is running on port 3005");
});
