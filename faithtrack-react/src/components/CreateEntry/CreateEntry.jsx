import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEntry() {

  const navigate = useNavigate();

  const [entry, setEntry] = useState({
    title: "",
    verse: "",
    reflection: "",
    prayer: ""
  });

  function handleChange(event) {

    const { name, value } = event.target;

    setEntry({
      ...entry,
      [name]: value
    });

  }

  function handleSubmit(event) {

    event.preventDefault();

    console.log("Submitting entry:", entry);

    fetch("http://localhost:3000/api/entries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(entry)
    })
      .then(response => response.json())
      .then(data => {

        console.log("Entry created:", data);

        navigate("/entries");

      })
      .catch(error => {

        console.error("Error creating entry:", error);

      });

  }

  return (
    <div className="container mt-4">

      <h2>Create Journal Entry</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">

          <label className="form-label">
            Title
          </label>

          <input
            type="text"
            className="form-control"
            name="title"
            value={entry.title}
            onChange={handleChange}
            required
          />

        </div>


        <div className="mb-3">

          <label className="form-label">
            Bible Verse
          </label>

          <input
            type="text"
            className="form-control"
            name="verse"
            value={entry.verse}
            onChange={handleChange}
          />

        </div>


        <div className="mb-3">

          <label className="form-label">
            Reflection
          </label>

          <textarea
            className="form-control"
            name="reflection"
            rows="5"
            value={entry.reflection}
            onChange={handleChange}
            required
          />

        </div>


        <div className="mb-3">

          <label className="form-label">
            Prayer
          </label>

          <textarea
            className="form-control"
            name="prayer"
            rows="5"
            value={entry.prayer}
            onChange={handleChange}
          />

        </div>


        <button
          type="submit"
          className="btn btn-primary me-2"
        >
          Save Entry
        </button>


        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/entries")}
        >
          Cancel
        </button>

      </form>

    </div>
  );
}

export default CreateEntry;