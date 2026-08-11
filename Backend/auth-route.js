import e from "express";
import { wrapAsync } from './wrapAsync.js'
import { googleAuth, login, logout, logoutAll, random, refreshToken, signup } from "./auth-controller.js";
const router = e.Router()

router.post('/signup', wrapAsync(signup))
router.post('/login', wrapAsync(login))
router.delete('/logout', wrapAsync(logout))
router.delete('/logout/all', wrapAsync(logoutAll))
router.get('/refreshToken', wrapAsync(refreshToken))
router.get("/random", wrapAsync(random))
router.post('/google-auth',wrapAsync(googleAuth))


export default router