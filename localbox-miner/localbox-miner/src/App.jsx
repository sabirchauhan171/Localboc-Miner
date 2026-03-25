import { useState, useEffect } from "react";
import RecordForm from "./components/RecordForm";
import RecordList from "./components/RecordList";
import "./App.css";

function App() {
  const [records, setRecords] = useState([]);
  const [editRecord, setEditRecord] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("localbox_records");
    if (saved) {
      setRecords(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("localbox_records", JSON.stringify(records));
  }, [records]);

  function addRecord(newRecord) {
    const updated = [...records, newRecord];
    setRecords(updated);
  }

  function updateRecord(updatedRecord) {
    const updated = records.map((r) =>
      r.id === updatedRecord.id ? updatedRecord : r
    );
    setRecords(updated);
    setEditRecord(null);
  }

  function deleteRecord(id) {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
  }

  function startEdit(id) {
    const found = records.find((r) => r.id === id);
    setEditRecord(found);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditRecord(null);
  }

  function clearAllRecords() {
    setRecords([]);
    setShowConfirm(false);
  }

  const lastRecord = records.length > 0 ? records[records.length - 1].name : "—";

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">LocalBox <em>Miner</em></span>
          </div>
          <p className="header-sub">Offline-first record manager · React + localStorage</p>
        </div>
      </header>

      <main className="main">
        <section className="stats-row">
          <div className="stat-card">
            <span className="stat-num">{records.length}</span>
            <span className="stat-label">Total Records</span>
          </div>
          <div className="stat-card">
            <span className="stat-num stat-name">{lastRecord}</span>
            <span className="stat-label">Last Added</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">{editRecord ? "Edit" : "Add"}</span>
            <span className="stat-label">Current Mode</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">LOCAL</span>
            <span className="stat-label">Storage: Browser</span>
          </div>
        </section>

        <div className="content-grid">
          <section className="panel form-panel">
            <h2 className="panel-title">
              {editRecord ? "Edit Record" : "Add Record"}
            </h2>
            <RecordForm
              editRecord={editRecord}
              onAdd={addRecord}
              onUpdate={updateRecord}
              onCancel={cancelEdit}
            />
          </section>

          <section className="panel list-panel">
            <div className="list-header">
              <h2 className="panel-title">Records</h2>
              {records.length > 0 && (
                <button
                  className="btn btn-danger-outline"
                  onClick={() => setShowConfirm(true)}
                >
                  Clear All
                </button>
              )}
            </div>

            {showConfirm && (
              <div className="confirm-box">
                <p>Are you sure you want to delete <strong>all records</strong>?</p>
                <div className="confirm-btns">
                  <button className="btn btn-danger" onClick={clearAllRecords}>
                    Yes, Clear All
                  </button>
                  <button className="btn btn-ghost" onClick={() => setShowConfirm(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <RecordList
              records={records}
              onDelete={deleteRecord}
              onEdit={startEdit}
            />
          </section>
        </div>
      </main>

      <footer className="footer">
        <p>LocalBox Miner · Data lives in your browser · No backend needed</p>
      </footer>
    </div>
  );
}

export default App;
