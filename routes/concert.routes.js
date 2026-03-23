import { Router } from "express";
import { delateConcert, getAllConcert, getOneConcert, postAllConcert, updateConcert } from "../controllers/concert.controller.js";

const concertRoutes = Router()

concertRoutes
    .get("/concerts", getAllConcert)
    .post("/concerts", postAllConcert)
    .get("/concert/:id", getOneConcert)
    .put("/concert/:id", updateConcert)
    .delete("/concert/:id", delateConcert)


export default concertRoutes;