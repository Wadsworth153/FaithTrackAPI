export interface JournalEntry {
    id?: number;
    title: string;
    verse: string;
    reflection: string;
    prayer: string;
    created_at?: Date;
}