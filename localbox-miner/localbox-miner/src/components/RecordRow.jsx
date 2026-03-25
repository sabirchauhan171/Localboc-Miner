function RecordRow({ record, index, onDelete, onEdit }) {
  return (
    <tr className="record-row">
      <td className="td-num">{index}</td>
      <td className="td-name">{record.name}</td>
      <td>
        <span className="badge">{record.category}</span>
      </td>
      <td className="td-note">{record.note || "—"}</td>
      <td className="td-date">{record.date}</td>
      <td className="td-actions">
        <button
          className="btn btn-sm btn-edit"
          onClick={() => onEdit(record.id)}
        >
          Edit
        </button>
        <button
          className="btn btn-sm btn-delete"
          onClick={() => onDelete(record.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default RecordRow;