import app from "./app";
import pool from "./config/database";

const PORT = 3000;

pool.getConnection()
    .then(connection => {
        console.log("Connected to MySQL database");
        connection.release();
    })
    .catch(error => {
        console.error("Database connection failed:", error);
    });


app.listen(PORT, () => {
    console.log(`FaithTrack API running on port ${PORT}`);
});