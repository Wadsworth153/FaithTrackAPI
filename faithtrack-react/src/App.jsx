import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Entries from "./components/Entries/Entries";
import EntryDetails from "./components/EntryDetails/EntryDetails";
import CreateEntry from "./components/CreateEntry/CreateEntry";
import EditEntry from "./components/EditEntry/EditEntry";

function Home() {
  return (
    <div className="container mt-4">
      <h1>Welcome to FaithTrack</h1>

      <p>
        FaithTrack is a Christian devotional journal application
        for managing Bible verses, reflections, and prayers.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/entries" element={<Entries />} />
        <Route path="/entries/:id" element={<EntryDetails />} />
        <Route path="/create" element={<CreateEntry />} />
        <Route path="/entries/:id/edit" element={<EditEntry />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;