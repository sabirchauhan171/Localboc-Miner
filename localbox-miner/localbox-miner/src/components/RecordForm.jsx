import { useState, useEffect } from "react";

function RecordForm({ editRecord, onAdd, onUpdate, onCancel }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editRecord) {
      setName(editRecord.name);
      setCategory(editRecord.category);
      setNote(editRecord.note);
      setError("");
    } else {
      setName("");
      setCategory("");
      setNote("");
      setError("");
    }
  }, [editRecord]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !category.trim()) {
      setError("Name and Category are required.");
      return;
    }

    if (editRecord) {
      onUpdate({
        ...editRecord,
        name: name.trim(),
        category: category.trim(),
        note: note.trim(),
      });
    } else {
      const newRecord = {
        id: Date.now(),
        name: name.trim(),
        category: category.trim(),
        note: note.trim(),
        date: new Date().toLocaleDateString(),
      };
      onAdd(newRecord);
    }

    setName("");
    setCategory("");
    setNote("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="record-form">
      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label className="form-label">Name *</label>
        <input
          type="text"
          className="form-input"
          placeholder="Enter name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Category *</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. Work, Personal..."
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Note</label>
        <textarea
          className="form-input form-textarea"
          placeholder="Optional note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editRecord ? "Update Record" : "Add Record"}
        </button>

        {editRecord && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default RecordForm;