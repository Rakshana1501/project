// src/components/NoteForm.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaTimes } from "react-icons/fa";

function NoteForm({ fetchNotes, onClose, editNote, showToast }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setDescription(editNote.description);
      setStatus(editNote.status || "pending");
    } else {
      setTitle("");
      setDescription("");
      setStatus("pending");
    }
  }, [editNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editNote) {
        await axios.put(`http://localhost:5000/api/notes/${editNote._id}`, {
          title,
          description,
          status,
        });
        showToast("Note updated successfully!", "success");
      } else {
        await axios.post("http://localhost:5000/api/notes", {
          title,
          description,
          status,
        });
        showToast("Note added successfully!", "success");
      }
      fetchNotes();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong!";
      showToast(msg, "error");
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-box" onClick={(e) => e.stopPropagation()}>
        <span className="close-cross" onClick={onClose}>
          <FaTimes />
        </span>
        <h2 style={{ margin: "0 0 20px", fontSize: "24px", color: "#333" }}>
          {editNote ? "Edit Note" : "Create New Note"}
        </h2>

        <form className="note-form" onSubmit={handleSubmit}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Title</label>
          <input
            className="note-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              fontSize: "16px",
              marginBottom: "16px",
            }}
          />

          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Description</label>
          <textarea
            className="note-textarea"
            rows="5"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              fontSize: "16px",
              resize: "vertical",
              marginBottom: "16px",
            }}
          />

          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Status</label>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <span style={{ color: status === "pending" ? "#f59e0b" : "#888", fontWeight: status === "pending" ? "bold" : "normal" }}>
              Pending
            </span>
            <label style={{ position: "relative", display: "inline-block", width: "60px", height: "34px" }}>
              <input
                type="checkbox"
                checked={status === "completed"}
                onChange={() => setStatus(status === "pending" ? "completed" : "pending")}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span
                style={{
                  position: "absolute",
                  cursor: "pointer",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: status === "completed" ? "#22c55e" : "#ccc",
                  transition: "0.4s",
                  borderRadius: "34px",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    content: '""',
                    height: "26px",
                    width: "26px",
                    left: status === "completed" ? "30px" : "4px",
                    top: "4px",
                    backgroundColor: "white",
                    transition: "0.4s",
                    borderRadius: "50%",
                  }}
                />
              </span>
            </label>
            <span style={{ color: status === "completed" ? "#22c55e" : "#888", fontWeight: status === "completed" ? "bold" : "normal" }}>
              Completed
            </span>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#6366f1",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#4f46e5")}
            onMouseLeave={(e) => (e.target.style.background = "#6366f1")}
          >
            {editNote ? "Update Note" : "Add Note"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NoteForm;