import pool from "../config/database";
import { JournalEntry } from "../models/entry.model";


export async function getAllEntries(): Promise<JournalEntry[]> {

    const [rows] = await pool.query(
        "SELECT * FROM journal_entries"
    );

    return rows as JournalEntry[];
}



export async function getEntryById(id:number): Promise<JournalEntry | null> {

    const [rows] = await pool.query(
        "SELECT * FROM journal_entries WHERE id = ?",
        [id]
    );

    const entries = rows as JournalEntry[];

    return entries.length > 0 ? entries[0] : null;
}



export async function createEntry(entry:JournalEntry) {

    const [result] = await pool.query(
        `
        INSERT INTO journal_entries
        (title, verse, reflection, prayer)
        VALUES (?, ?, ?, ?)
        `,
        [
            entry.title,
            entry.verse,
            entry.reflection,
            entry.prayer
        ]
    );

    return result;
}



export async function updateEntry(
    id:number,
    entry:JournalEntry
){

    const [result] = await pool.query(
        `
        UPDATE journal_entries
        SET title=?, verse=?, reflection=?, prayer=?
        WHERE id=?
        `,
        [
            entry.title,
            entry.verse,
            entry.reflection,
            entry.prayer,
            id
        ]
    );

    return result;
}



export async function deleteEntry(id:number){

    const [result] = await pool.query(
        "DELETE FROM journal_entries WHERE id=?",
        [id]
    );

    return result;
}