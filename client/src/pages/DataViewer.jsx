import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DataTable from "../components/DataTable";

export default function DataViewer() {
  const { entity } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      try {
        const res = await fetch(`http://localhost:5011/${entity}`);
        if (!res.ok) {
          throw new Error(`Failed to fetch data for ${entity}`);
        }
        const json = await res.json();
        if (!ignore) {
          setData(json);
        }
      } catch (err) {
        if (!ignore) {
          console.error(err);
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [entity]);

  let displayTitle = entity.charAt(0).toUpperCase() + entity.slice(1);
  displayTitle = displayTitle.replace(/([A-Z])/g, " $1").trim(); // spaced out camelCase

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>{displayTitle} Data</h1>
        <p>Viewing all records for {displayTitle}.</p>
      </header>

      {loading && <div className="loading">Loading data...</div>}

      {error && (
        <div className="error-container">
          <h2>Oops!</h2>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="table-container full-width">
          <DataTable data={data} />
        </div>
      )}
    </div>
  );
}
