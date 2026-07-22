import express from "express";
import { logingIn, fetch } from "../controllers/adminController.js";
const router = express.Router();

router.get("/", (req, res) => {

  res.status(200).sendFile(process.cwd() + '/src/view/admin.html')
})

router.get("/login", (req, res) => {

  res.status(200).sendFile(process.cwd() + "/src/view/login.html")
})

router.post("/logging-in", logingIn)

router.get("/fetch", fetch)

export default router;