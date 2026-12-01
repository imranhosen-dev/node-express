import { Router } from "express";
import { authController } from "./auth.controller";
import { METHODS } from "http";


const router = Router();
router.post('/login', authController.loginUser)
export const authRoute = router;

