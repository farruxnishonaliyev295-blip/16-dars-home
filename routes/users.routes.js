import { Router } from "express";
import { dateleUser, getAllUsers, postUsers, updateUsers } from "../controllers/users.controller.js";

const usersRouters = Router();

usersRouters
    .get("/users", getAllUsers)
    .post("/users", postUsers)
    .put("/users/:id", updateUsers)
    .delete("/users/:id", dateleUser)

export default usersRouters;