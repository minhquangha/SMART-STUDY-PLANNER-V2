import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import prisma from "@prisma/client";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("API running 🚀");
});

app.post("/users", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.create({
      data: { email, password },
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Error" });
  }
});

app.get("/users", async (req: Request, res: Response) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});