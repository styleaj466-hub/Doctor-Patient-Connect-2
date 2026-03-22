import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import doctorsRouter from "./doctors";
import patientsRouter from "./patients";
import consultationsRouter from "./consultations";
import adminRouter from "./admin";
import webrtcRouter from "./webrtc";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/doctors", doctorsRouter);
router.use("/patients", patientsRouter);
router.use("/consultations", consultationsRouter);
router.use("/admin", adminRouter);
router.use("/webrtc", webrtcRouter);

export default router;
