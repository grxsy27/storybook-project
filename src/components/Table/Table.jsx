import React from 'react';
import './Table.css';

export const Table = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="table-empty">No data available</div>;
  }

  // Generate headers from the keys of the first object
  const headers = Object.keys(data[0]);

  return (
    <div className="table-container">
      <table className="custom-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header.toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id || index}>
              {headers.map((header) => (
                <td key={`${index}-${header}`}>
                  {Array.isArray(row[header]) ? row[header].join(', ') : row[header]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};