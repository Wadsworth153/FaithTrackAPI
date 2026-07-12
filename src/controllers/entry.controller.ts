import { Request, Response } from "express";

import {
    getAllEntries,
    getEntryById,
    createEntry,
    updateEntry,
    deleteEntry
} from "../dao/entry.dao";



export async function readEntries(
    req:Request,
    res:Response
){

    const entries = await getAllEntries();

    res.json(entries);
}



export async function readEntry(
    req:Request,
    res:Response
){

    const id = Number(req.params.id);

    const entry = await getEntryById(id);

    if(!entry){
        res.status(404).json({
            message:"Entry not found"
        });
        return;
    }

    res.json(entry);
}



export async function addEntry(
    req:Request,
    res:Response
){

    await createEntry(req.body);

    res.status(201).json({
        message:"Journal entry created"
    });
}



export async function editEntry(
    req:Request,
    res:Response
){

    const id = Number(req.params.id);

    await updateEntry(id, req.body);

    res.json({
        message:"Journal entry updated"
    });
}



export async function removeEntry(
    req:Request,
    res:Response
){

    const id = Number(req.params.id);

    await deleteEntry(id);

    res.json({
        message:"Journal entry deleted"
    });
}