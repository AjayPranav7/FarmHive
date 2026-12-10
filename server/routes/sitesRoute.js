import express from 'express';
import { createSites, getAllSites, getSite } from '../controllers/sitesController.js';
import jwtCheck from '../config/auth0Config.js';

const router = express.Router()

router.post("/create", jwtCheck, createSites)
router.get("/allsites",getAllSites)
router.get("/:id",getSite)

export {router as sitesRoute}