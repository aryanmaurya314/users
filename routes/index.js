import { Router } from "express";
import db from "../db.js";

const router = Router();

router.get("/", (_req, res) => {
  return res.status(200).json({
    status: "success",
    message: "All is well!",
  });
});

router.post("/users", (req, res) => {
  const userDetails = req.body; // {id, name}

  const isExists = db.some((u) => u.id === userDetails.id);
  if (isExists) {
    return res.status(400).json({
      status: "failed",
      message: "User already exist",
    });
  }

  db.push(userDetails);

  return res.status(201).json({
    status: "success",
    message: "User created",
  });
});

router.get("/users/:id", (req, res) => {
  const userid = Number(req.params.id);

  const user = db.find((u) => u.id === userid);
  if (!user) {
    return res.status(400).json({
      status: "failed",
      message: "User doesn't exist",
    });
  }

  return res.status(200).json({
    status: "success",
    message: "User fetched",
    data: user,
  });
});

router.get("/users", (req, res) => {
  const users = db;

  return res.status(200).json({
    status: "success",
    message: "All users fetched",
    data: users,
  });
});

router.delete("/users/:id", (req, res) => {
  const userid = Number(req.params.id);

  const userIndex = db.findIndex((u) => u.id == userid);
  if (userIndex === -1) {
    return res.status(400).json({
      status: "failed",
      message: "[Delete Failed] User doesn't exist",
    });
  }

  db.splice(userIndex, 1);

  return res.status(204).send();
});

export default router;
