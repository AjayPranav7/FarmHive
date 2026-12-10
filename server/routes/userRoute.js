import express from 'express';
import { cancelBooking, connsite, createUser, getAllBookings, getAllFavs, tofav } from '../controllers/userController.js';
import jwtCheck from '../config/auth0Config.js';
const router = express.Router()

router.post("/register", jwtCheck, createUser)
router.post("/connectsite/:id", jwtCheck, connsite)
router.post("/allBookings", jwtCheck, getAllBookings)
router.post("/cancelBookings/:id", jwtCheck, cancelBooking)
router.post("/toFav/:rid",jwtCheck, tofav)
router.post("/allFav/",jwtCheck, getAllFavs)

export {router as userRoute}