import express from "express";
import { isAdmin, isAuth } from "../middlewares/isAuth.js";
import {
  approveRestaurant,
  approveRider,
  getPendingRestaurant,
  getPendingRiders,
  getRestaurants,
  getRiders,
  rejectRestaurant,
  rejectRider,
  verifyRestaurant,
  verifyRider,
} from "../controllers/admin.js";

const router = express.Router();

router.get("/admin/restaurant/pending", isAuth, isAdmin, getPendingRestaurant);
router.get("/admin/rider/pending", isAuth, isAdmin, getPendingRiders);


router.put("/restaurant/reject/:id", isAuth, isAdmin, rejectRestaurant);
// ===== RIDERS =====
router.get("/rider", isAuth, isAdmin, getRiders);
 router.put("/rider/approve/:id", isAuth, isAdmin, approveRider);
router.put("/rider/reject/:id", isAuth, isAdmin, rejectRider);


 router.get("/restaurant", isAuth, isAdmin, getRestaurants);
 router.put("/restaurant/approve/:id", isAuth, isAdmin, approveRestaurant);
router.put("/restaurant/reject/:id", isAuth, isAdmin, rejectRestaurant);

router.patch("/verify/rider/:id", isAuth, isAdmin, verifyRider);
router.patch("/verify/restaurant/:id", isAuth, isAdmin, verifyRestaurant);

export default router;
