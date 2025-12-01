import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaPlus, FaEdit, FaTrash, FaHome, FaStar, FaCalendarAlt,
  FaFolder, FaBars, FaArrowUp, FaArrowDown, FaChartBar,
  FaTimes, FaCheckCircle, FaClock, FaEye
} from "react-icons/fa";
import NoteForm from "./components/NoteForm";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTab, setFilterTab] = useState("all");
  const [showPopup, setShowPopup] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileStatsOpen, setMobileStatsOpen] = useState(false);
  const [readMoreNote, setReadMoreNote] = useState(null);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast({ ...toast, show: false }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
  };

  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notes");
      setNotes(res.data);
    } catch (err) {
      console.error(err);
      showToast("Failed to load notes", "error");
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleSearch = async (term) => {
    setSearchTerm(term);
    if (term.trim()) {
      try {
        const res = await axios.get(`http://localhost:5000/api/notes/search/${term}`);
        setNotes(res.data);
      } catch (err) { console.error(err); }
    } else {
      fetchNotes();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`);
      fetchNotes();
      showToast("Note deleted successfully!", "success");
    } catch (err) {
      showToast("Failed to delete note", "error");
    }
  };

  const filteredNotes = notes.filter((note) => filterTab === "all" || note.status === filterTab);
  const pendingCount = notes.filter((n) => n.status === "pending").length;
  const completedCount = notes.filter((n) => n.status === "completed").length;
  const total = notes.length || 1;

  const truncate = (text, maxLength = 110) => {
    if (!text) return "";
    return text.length <= maxLength ? text : text.substring(0, maxLength) + "...";
  };

  return (
    <>
      <button className="burger-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
        <FaBars size={28} />
      </button>

      <button className="mobile-stats-fab" onClick={() => setMobileStatsOpen(true)}>
        <FaChartBar size={26} />
      </button>

      <div className="dashboard">
        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="logo">NotesApp</div>
          <ul className="sidebar-menu">
            <li><FaHome size={24} /></li>
            <li><FaStar size={24} /></li>
            <li><FaCalendarAlt size={24} /></li>
            <li><FaFolder size={24} /></li>
            <li><FaTrash size={24} /></li>
          </ul>
          <button className="add-btn-sidebar" onClick={() => { setShowPopup(true); setEditNote(null); setSidebarOpen(false); }}>
            <FaPlus size={26} />
          </button>
        </aside>

        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

        <main className="content">
          <div className="top-controls">
            <input
              type="text"
              placeholder="Search notes..."
              className="search-box"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <button className="add-btn" onClick={() => { setShowPopup(true); setEditNote(null); }}>
              <FaPlus /> Add Note
            </button>
          </div>

          <div className="cards-container">
            {filteredNotes.map((note) => (
              <div key={note._id} className="note-card-pro">
                <div className="note-avatar-pro">
                  <span>{note.title[0]?.toUpperCase() || "N"}</span>
                </div>
                <h3 className="note-title-pro">{note.title}</h3>
                <p className="note-desc-pro">
                  {truncate(note.description)}
                  {note.description?.length > 110 && (
                    <span className="read-more-pro" onClick={() => setReadMoreNote(note)}>Read more</span>
                  )}
                </p>
                <div className="status-badge-pro">
                  {note.status === "completed" ? <FaCheckCircle /> : <FaClock />}
                  <span>{note.status.charAt(0).toUpperCase() + note.status.slice(1)}</span>
                </div>
                <div className="card-actions-pro">
                  <button onClick={() => { setEditNote(note); setShowPopup(true); }} className="action-btn-pro edit-btn-pro" title="Edit">
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(note._id)} className="action-btn-pro delete-btn-pro" title="Delete">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="table-section-modern">
            <div className="filter-tabs-modern">
              <button className={filterTab === "all" ? "tab-m active" : "tab-m"} onClick={() => setFilterTab("all")}>
                All <span className="count-badge">{notes.length}</span>
              </button>
              <button className={filterTab === "pending" ? "tab-m active" : "tab-m"} onClick={() => setFilterTab("pending")}>
                Pending <span class="count-badge">{pendingCount}</span>
              </button>
              <button className={filterTab === "completed" ? "tab-m active" : "tab-m"} onClick={() => setFilterTab("completed")}>
                Completed <span class="count-badge">{completedCount}</span>
              </button>
            </div>

            <div className="table-container-modern">
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredNotes.map((note, index) => (
                    <tr key={note._id} className="table-row-animate" style={{ "--row-index": index }}>
                      <td className="title-cell">
                        <div className="title-flex">
                          <div className="mini-avatar">{note.title[0]?.toUpperCase()}</div>
                          <span className="title-text">{note.title}</span>
                        </div>
                      </td>

                      {/* ONLY CHANGE: Description limited to 2 lines with ellipsis */}
                      <td className="desc-cell" style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        lineHeight: "1.6em",
                        maxHeight: "3.2em"
                      }}>
                        {note.description || "No description"}
                      </td>

                      <td>
                        <span className={`status-badge-modern ${note.status}`}>
                          {note.status === "completed" ? <FaCheckCircle /> : <FaClock />}
                          <span>{note.status.charAt(0).toUpperCase() + note.status.slice(1)}</span>
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button onClick={() => setReadMoreNote(note)} className="btn-view" title="View">
                            <FaEye />
                          </button>
                          <button onClick={() => { setEditNote(note); setShowPopup(true); }} className="btn-edit" title="Edit">
                            <FaEdit />
                          </button>
                          <button onClick={() => handleDelete(note._id)} className="btn-delete" title="Delete">
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        <aside className="right-panel">
          <div className="profile-box">
            <div className="avatar-initial">R</div>
            <h3>Rakshana</h3>
            <p>MERN Developer</p>
          </div>
          <div className="summary">
            <h4>Total Notes</h4>
            <p className="summary-value">{notes.length}</p>
          </div>
          <div className="status-rings">
            <div className="ring-card">
              <div className="progress-circle" style={{ "--value": Math.round((pendingCount / total) * 100) || 0 }}>
                <div className="ring-content">
                  <span className="ring-number">{pendingCount}</span>
                  <FaArrowDown className="ring-arrow down-arrow" />
                </div>
              </div>
              <p className="ring-label">Pending</p>
              <p className="ring-sublabel">Need attention</p>
            </div>
            <div className="ring-card">
              <div className="progress-circle completed" style={{ "--value": Math.round((completedCount / total) * 100) || 0 }}>
                <div className="ring-content">
                  <span className="ring-number">{completedCount}</span>
                  <FaArrowUp className="ring-arrow up-arrow" />
                </div>
              </div>
              <p className="ring-label">Completed</p>
              <p className="ring-sublabel">Great progress!</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Stats Sheet */}
      {mobileStatsOpen && (
        <>
          <div className="mobile-stats-overlay" onClick={() => setMobileStatsOpen(false)} />
          <div className="mobile-stats-sheet">
            <div className="sheet-header">
              <div className="sheet-handle" />
              <button onClick={() => setMobileStatsOpen(false)}><FaTimes size={24} /></button>
            </div>
            <div className="mobile-stats-content">
              <div className="profile-box">
                <div className="avatar-initial">R</div>
                <h3>Rakshana</h3>
                <p>MERN Developer</p>
              </div>
              <div className="summary">
                <h4>Total Notes</h4>
                <p className="summary-value">{notes.length}</p>
              </div>
              <div className="status-rings">
                <div className="ring-card">
                  <div className="progress-circle" style={{ "--value": Math.round((pendingCount / total) * 100) || 0 }}>
                    <div className="ring-content">
                      <span className="ring-number">{pendingCount}</span>
                      <FaArrowDown className="ring-arrow down-arrow" />
                    </div>
                  </div>
                  <p className="ring-label">Pending</p>
                </div>
                <div className="ring-card">
                  <div className="progress-circle completed" style={{ "--value": Math.round((completedCount / total) * 100) || 0 }}>
                    <div className="ring-content">
                      <span className="ring-number">{completedCount}</span>
                      <FaArrowUp className="ring-arrow up-arrow" />
                    </div>
                  </div>
                  <p className="ring-label">Completed</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Popups */}
      {showPopup && (
        <NoteForm fetchNotes={fetchNotes} onClose={() => { setShowPopup(false); setEditNote(null); }} editNote={editNote} showToast={showToast} />
      )}

      {readMoreNote && (
        <div className="popup-overlay" onClick={() => setReadMoreNote(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "680px", width: "92%" }}>
            <span className="close-cross" onClick={() => setReadMoreNote(null)}><FaTimes /></span>
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div className="note-avatar-pro" style={{ width: "90px", height: "90px", fontSize: "40px", margin: "0 auto 18px" }}>
                {readMoreNote.title?.[0]?.toUpperCase() || "?"}
              </div>
              <h2 style={{ fontSize: "26px", margin: "8px 0", color: "#1e293b" }}>
                {readMoreNote.title || "Untitled Note"}
              </h2>
              <div className="status-badge-pro" style={{ display: "inline-flex", marginTop: "12px" }}>
                {readMoreNote.status === "completed" ? <FaCheckCircle /> : <FaClock />}
                <span>{readMoreNote.status.charAt(0).toUpperCase() + readMoreNote.status.slice(1)}</span>
              </div>
            </div>
            <div style={{
              background: "linear-gradient(145deg, #f8fafc, #f1f5f9)",
              padding: "28px",
              borderRadius: "18px",
              lineHeight: "1.9",
              fontSize: "16.5px",
              color: "#334155",
              border: "1px solid #e2e8f0"
            }}>
              <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{readMoreNote.description || "No description provided."}</p>
            </div>
            <div style={{ textAlign: "center", marginTop: "28px" }}>
              <button onClick={() => setReadMoreNote(null)}
                style={{
                  padding: "14px 48px",
                  background: "linear-gradient(135deg, #6366f1, #4f46e5)",
                  color: "white",
                  border: "none",
                  borderRadius: "14px",
                  fontSize: "17px",
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 8px 20px rgba(99,102,241,0.3)",
                  transition: "all 0.3s"
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast.show && (
        <div style={{
          position: "fixed",
          top: "30px",
          right: "30px",
          background: toast.type === "success"
            ? "linear-gradient(135deg, #22c55e, #16a34a)"
            : "linear-gradient(135deg, #ef4444, #dc2626)",
          color: "white",
          padding: "16px 28px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          zIndex: 9999,
          fontWeight: "600",
          fontSize: "15px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          minWidth: "320px",
          animation: "slideInRight 0.5s ease-out",
          backdropFilter: "blur(10px)",
        }}>
          <span style={{ fontSize: "20px" }}>
            {toast.type === "success" ? "Success" : "Error"}
          </span>
          <span>{toast.message}</span>
        </div>
      )}

      <style jsx>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        /* ALL YOUR ORIGINAL STYLES REMAIN UNCHANGED */
        .note-card-pro { 
        position: relative; 
        background: white; 
        border-radius: 20px; 
        padding: 28px 24px; 
        box-shadow: 0 8px 25px rgba(0,0,0,0.08); 
        transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); 
        overflow: hidden; 
        border: 1px solid #f0f2f5; 
        }
        .note-card-pro::before { 
        content: ''; 
        position: absolute; 
        top: 0; left: 0; 
        right: 0; 
        height: 5px; 
        background: linear-gradient(90deg, #8b5cf6, #3b82f6, #10b981); 
        border-radius: 20px 20px 0 0; 
        }
        .note-card-pro:hover { 
        transform: translateY(-12px) scale(1.02); 
        box-shadow: 0 24px 50px rgba(0,0,0,0.18); 
        border-color: #e0e7ff; 
        }
        .note-avatar-pro { width: 68px; height: 68px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 28px; font-weight: bold; display: flex; align-items: center; justify-content: center; margin: 0 auto 18px; box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3); transition: all 0.3s; }
        .note-card-pro:hover .note-avatar-pro { transform: scale(1.12) rotate(6deg); box-shadow: 0 12px 28px rgba(102, 126, 234, 0.4); }
        .note-title-pro { font-size: 20px; font-weight: 700; color: #1e293b; text-align: center; margin: 0 0 12px; }
        .note-desc-pro { color: #64748b; font-size: 15px; line-height: 1.7; text-align: center; margin: 14px 0; }
        .read-more-pro { color: #6366f1; font-weight: 600; cursor: pointer; margin-left: 6px; }
        .read-more-pro:hover { color: #4f46e5; text-decoration: underline; }
        .status-badge-pro { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 30px; font-size: 13px; font-weight: 600; background: rgba(34,197,94,0.12); color: #16a34a; margin: 16px auto 0; }
        .status-badge-pro:has(+ .pending), .status-badge-pro.pending { background: rgba(251,146,60,0.12) !important; color: #ea580c !important; }
        .card-actions-pro { position: absolute; top: 16px; right: 16px; display: flex; gap: 10px; opacity: 0; transition: opacity 0.3s; }
        .note-card-pro:hover .card-actions-pro { opacity: 1; }
        .action-btn-pro { width: 40px; height: 40px; border-radius: 12px; border: none; display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer; transition: all 0.3s; backdrop-filter: blur(10px); }
        .edit-btn-pro { background: rgba(99,102,241,0.15); color: #6366f1; }
        .edit-btn-pro:hover { background: #6366f1; color: white; transform: translateY(-3px); }
        .delete-btn-pro { background: rgba(239,68,68,0.15); color: #ef4444; }
        .delete-btn-pro:hover { background: #ef4444; color: white; transform: translateY(-3px); }

        /* Table & Other Styles */
        .table-section-modern { margin-top: 50px; }
        .filter-tabs-modern { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; }
        .tab-m { padding: 10px 20px; border-radius: 14px; background: #f8fafc; border: 1px solid #e2e8f0; font-weight: 600; transition: all 0.3s; color: #475569; }
        .tab-m.active { background: linear-gradient(135deg, #6366f1, #4f46e5); color: white; border-color: transparent; box-shadow: 0 8px 20px rgba(99,102,241,0.3); }
        .count-badge { margin-left: 8px; background: rgba(255,255,255,0.3); padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: bold; }
        .modern-table { width: 100%; border-collapse: separate; border-spacing: 0; }
        .modern-table th { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 20px 18px; text-align: left; font-weight: 600; font-size: 15px; }
        .table-row-animate { animation: slideUp 0.6s ease-out forwards; opacity: 0; transform: translateY(30px); animation-delay: calc(var(--row-index) * 0.08s); }
        @keyframes slideUp { to { opacity: 1; transform: translateY(0); } }
        .modern-table td { padding: 20px 18px; border-bottom: 1px solid #f1f5f9; transition: all 0.3s; }
        .modern-table tr:hover { background: linear-gradient(90deg, rgba(99,102,241,0.04), rgba(168,85,247,0.04)); transform: translateY(-2px); }
        .title-flex { display: flex; align-items: center; gap: 14px; }
        .mini-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #667eea, #764ba2); color: white; font-weight: bold; font-size: 15px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(102,126,234,0.3); }
        .title-text { font-weight: 600; color: #1e293b; }
        .status-badge-modern { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 30px; font-size: 13px; font-weight: 600; }
        .status-badge-modern.completed { background: rgba(34,197,94,0.15); color: #16a34a; }
        .status-badge-modern.pending { background: rgba(251,146,60,0.15); color: #ea580c; }
        .action-buttons { display: flex; gap: 10px; justify-content: center; }
        .btn-view, .btn-edit, .btn-delete { width: 42px; height: 42px; border-radius: 14px; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s; font-size: 16px; }
        .btn-view { background: rgba(99,102,241,0.12); color: #6366f1; }
        .btn-edit { background: rgba(34,197,94,0.12); color: #16a34a; }
        .btn-delete { background: rgba(239,68,68,0.12); color: #ef4444; }
        .btn-view:hover { background: #6366f1; color: white; transform: translateY(-4px); }
        .btn-edit:hover { background: #16a34a; color: white; transform: translateY(-4px); }
        .btn-delete:hover { background: #ef4444; color: white; transform: translateY(-4px); }

        .right-panel { width: 280px; background: white; padding: 30px; box-shadow: -4px 0 20px rgba(0,0,0,0.06); border-left: 1px solid #f1f5f9; }
        .mobile-stats-fab { display: none; position: fixed; bottom: 20px; right: 20px; background: #0084ff; color: white; border: none; width: 60px; height: 60px; border-radius: 50%; cursor: pointer; box-shadow: 0 8px 25px rgba(0,132,255,0.4); z-index: 998; }
        .mobile-stats-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 999; }
        .mobile-stats-sheet { position: fixed; bottom: 0; left: 0; right: 0; background: white; border-top-left-radius: 24px; border-top-right-radius: 24px; max-height: 90vh; overflow-y: auto; z-index: 1000; box-shadow: 0 -10px 30px rgba(0,0,0,0.2); }
        .sheet-header { padding: 16px; display: flex; justify-content: space-between; align-items: center; }
        .sheet-handle { width: 40px; height: 5px; background: #ddd; border-radius: 3px; margin: 0 auto; }

        @media (max-width: 1024px) { .right-panel { display: none; } }
        @media (max-width: 768px) {
          .mobile-stats-fab { display: flex; align-items: center; justify-content: center; }
          .content { margin-left: 0; padding-top: 90px; }
        }
      `}</style>
    </>
  );
}

export default App;