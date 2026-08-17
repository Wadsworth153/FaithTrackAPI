import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function EntryDetails() {

  const { id } = useParams();

  const [entry, setEntry] = useState(null);

  useEffect(() => {

    fetch(`http://localhost:3000/api/entries/${id}`)
      .then(response => response.json())
      .then(data => {
        console.log("Entry loaded:", data);
        setEntry(data);
      })
      .catch(error => {
        console.error("Error loading entry:", error);
      });

  }, [id]);

  if (!entry) {
    return (
      <div className="container mt-4">
        <p>Loading entry...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <h2>{entry.title}</h2>

      <div className="card mt-3">

        <div className="card-body">

          <h5 className="card-title">
            Bible Verse
          </h5>

          <p className="card-text">
            {entry.verse}
          </p>

          <h5 className="card-title">
            Reflection
          </h5>

          <p className="card-text">
            {entry.reflection}
          </p>

          <h5 className="card-title">
            Prayer
          </h5>

          <p className="card-text">
            {entry.prayer}
          </p>

          <Link
            to="/entries"
            className="btn btn-primary"
          >
            Back to Entries
          </Link>

        </div>

      </div>

    </div>
  );
}

export default EntryDetails;