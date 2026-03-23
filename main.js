import express from "express";
import apiRoutes from "./routes/index.js";

const app = express();

app.use(express.json())

app.use("/api", apiRoutes)
const PORT = 4545;

app.listen(PORT, () => {
    console.log(`listen on ${PORT}`)
})