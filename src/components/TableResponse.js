const TableResponse = ({ data }) => {
  if (!data || data.length === 0) return null;

  const columns = Object.keys(data[0]);

  return (
    <table className="w-full mt-3 border-collapse border border-gray-300 dark:border-gray-700">
      <thead className="bg-gray-200 dark:bg-gray-700">
        <tr>
          {columns.map((col) => (
            <th key={col} className="border p-2">
              {col}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
          <tr key={index} className="odd:bg-gray-50 dark:odd:bg-gray-800">
            {columns.map((col) => (
              <td key={col} className="border p-2">
                {row[col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TableResponse;
