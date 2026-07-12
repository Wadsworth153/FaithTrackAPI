import express from "express";
import cors from "cors";

import entryRoutes from "./routes/entry.routes";


const app = express();


app.use(cors());

app.use(express.json());


app.get("/", (req,res)=>{
    res.send("FaithTrack API is running!");
});


app.use("/api/entries", entryRoutes);


export default app;