import { Router } from "express";
import { getMe, updateMe, deleteMe, listUsers } from "../controllers/userController";
import { authMiddleware } from "../middleware/authMiddleware";
const router = Router();

router.get("/", listUsers);
router.get("/me", authMiddleware, getMe);
router.put("/me", authMiddleware, updateMe);
router.delete("/me", authMiddleware, deleteMe);

export default router;
