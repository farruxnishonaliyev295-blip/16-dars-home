import { Router } from "express";
import usersRouters from "./users.routes.js";
import concertRoutes from "./concert.routes.js";
import tariffRoutes from "./tariffs.routes.js";
import ticketRoutes from "./tickets.routes.js";

const apiRoutes = Router();

apiRoutes.use(usersRouters, concertRoutes,tariffRoutes,ticketRoutes)

export default apiRoutes;