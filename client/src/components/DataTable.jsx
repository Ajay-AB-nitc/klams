export default function DataTable({ data }) {
  if (!data || data.length === 0) {
    return <div className="empty-state">No data available to display.</div>;
  }

  // Extract keys for table headers based on the first object
  const columns = Object.keys(data[0]);

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col.replace(/_/g, " ").toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              {columns.map((col) => (
                <td key={col}>
                  {/* format date arrays correctly if they exist */}
                  {row[col] !== null && row[col] !== undefined 
                    ? String(row[col]) 
                    : "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
