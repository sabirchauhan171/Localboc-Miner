import RecordRow from "./RecordRow";

function RecordList({ records, onDelete, onEdit }) {
  if (records.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon"></span>
        <p>No records found. Add one using the form!</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="record-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Category</th>
            <th>Note</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <RecordRow
              key={record.id}
              record={record}
              index={index + 1}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecordList;