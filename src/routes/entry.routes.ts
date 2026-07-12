import express from "express";

import {
    readEntries,
    readEntry,
    addEntry,
    editEntry,
    removeEntry
} from "../controllers/entry.controller";


const router = express.Router();


router.get("/", readEntries);

router.get("/:id", readEntry);

router.post("/", addEntry);

router.put("/:id", editEntry);

router.delete("/:id", removeEntry);


export default router;