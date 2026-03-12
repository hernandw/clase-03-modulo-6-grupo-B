import express from "express";
import {
  home,
  contact,
  about,
  getUsers,
  getProducts,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", home);

router.get("/about", about);

router.get("/contact", contact);

router.get("/users", getUsers);

router.get("/products", getProducts);

export default router;
