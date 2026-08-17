import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Entries() {

  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/entries")
      .then(response => response.json())
      .then(data => {
        console.log("Entries loaded:", data);
        setEntries(data);
      })
      .catch(error => {
        console.error("Error loading entries:", error);
      });
  }, []);

  function deleteEntry(id) {

  if (!window.confirm("Delete this journal entry?")) {
    return;
  }

  fetch(`http://localhost:3000/api/entries/${id}`, {
    method: "DELETE"
  })
    .then(response => {

      if (!response.ok) {
        throw new Error("Failed to delete entry");
      }

      console.log("Entry deleted:", id);

      setEntries(entries.filter(entry => entry.id !== id));

    })
    .catch(error => {

      console.error("Error deleting entry:", error);

    });
}

  return (
    <div className="container mt-4">

      <h2>FaithTrack Journal Entries</h2>

      <table className="table table-striped">

        <thead>
          <tr>
            <th>Title</th>
            <th>Verse</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {entries.map(entry => (

            <tr key={entry.id}>

              <td>{entry.title}</td>

              <td>{entry.verse}</td>

              <td>

                <Link
  to={`/entries/${entry.id}`}
  className="btn btn-info btn-sm me-2"
>
  View
</Link>

                <Link
  to={`/entries/${entry.id}/edit`}
  className="btn btn-warning btn-sm me-2"
>
  Edit
</Link>

                <button
  className="btn btn-danger btn-sm"
  onClick={() => deleteEntry(entry.id)}
>
  Delete
</button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Entries;