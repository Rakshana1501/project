import React, { useState, useEffect } from "react";
import axios from "axios";

function EditNotePopup({ note, fetchNotes, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending"); // ✅ updated default

  // ⭐ Load EXISTING values when popup opens
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setDescription(note.description);
      setStatus(note.status || "pending");
    }
  }, [note]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/api/notes/${note._id}`, {
      title,
      description,
      status,
    });

    fetchNotes();
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">

        <span className="close-cross" onClick={onClose}>&times;</span>

        <h2>Edit Note</h2>

        <form className="note-form" onSubmit={handleUpdate}>

          <label>Title</label>
          <input
            className="note-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Description</label>
          <textarea
            className="note-textarea"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* ⭐ STATUS TOGGLE */}
          <label>Status</label>
          <div className="toggle-box">

            <span className={status === "pending" ? "pending-label" : ""}>
              Pending
            </span>

            <label className="switch">
              <input
                type="checkbox"
                checked={status === "completed"}
                onChange={() =>
                  setStatus(status === "pending" ? "completed" : "pending")
                }
              />
              <span className="slider"></span>
            </label>

            <span className={status === "completed" ? "completed-label" : ""}>
              Completed
            </span>

          </div>

          <button className="note-btn" type="submit">
            Update Note
          </button>
        </form>
      </div>

      {/* SAME STYLE AS ADD NOTE POPUP */}
      
    </div>
  );
}

export default EditNotePopup;
