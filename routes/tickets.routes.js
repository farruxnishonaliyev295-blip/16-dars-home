import { Router } from "express";
import {
  getAllTickets,
  getOneTicket,
  postTicket,
  deleteTicket
} from "../controllers/ticket.controller.js";

const ticketRoutes = Router();

ticketRoutes
  .get("/tickets", getAllTickets)
  .post("/tickets", postTicket)
  .get("/tickets/:id", getOneTicket)
  .delete("/tickets/:id", deleteTicket);

export default ticketRoutes;