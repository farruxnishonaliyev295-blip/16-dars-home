import { Router } from "express";
import {
  getAllTariffs,
  getOneTariff,
  postTariff,
  updateTariff,
  deleteTariff
} from "../controllers/tariff.controller.js";

const tariffRoutes = Router();

tariffRoutes
  .get("/tariffs", getAllTariffs)
  .post("/tariffs", postTariff)
  .get("/tariffs/:id", getOneTariff)
  .put("/tariffs/:id", updateTariff)
  .delete("/tariffs/:id", deleteTariff);

export default tariffRoutes;