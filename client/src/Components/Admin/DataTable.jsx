const DataTable = ({ data, columns, onEdit, onDelete, onRowClick, loading }) => {
  if (loading) return <p className="text-center p-4">Loading...</p>;

  if (!data || data.length === 0)
    return <p className="text-center p-4">No data available.</p>;

  return (
    <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          {columns.map((col) => (
            <th key={col} className="text-left p-3 capitalize">
              {col.replace(/([A-Z])/g, " $1")} {/* convert camelCase to words */}
            </th>
          ))}
          <th className="text-center p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr
            key={item._id}
            className="border-t hover:bg-gray-50 cursor-pointer"
            onClick={() => onRowClick && onRowClick(item._id)}
          >
            {columns.map((col) => (
              <td key={col} className="p-3">
                {item[col] || "-"}
              </td>
            ))}
            <td className="text-center p-3">
              <button
                onClick={(e) => {
                  e.stopPropagation(); // prevent row click
                  onEdit(item);
                }}
                className="text-blue-600 mr-2 hover:underline"
              >
                ✏️
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item._id);
                }}
                className="text-red-600 hover:underline"
              >
                ❌
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;
