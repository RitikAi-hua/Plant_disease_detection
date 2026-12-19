import React from "react";
import { useCallback, useEffect, useState } from "react";

const API = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
const PAGE_SIZE = 10;

export default function History() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${API}/history?limit=${PAGE_SIZE}&offset=${page * PAGE_SIZE}`
      );
      if (!res.ok) throw new Error("Could not load history.");
      const data = await res.json();
      setItems(data.items);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this record?")) return;
    const res = await fetch(`${API}/history/${id}`, { method: "DELETE" });
    if (res.ok) load();
    else setError("Delete failed.");
  }

  const lastPage = Math.max(0, Math.ceil(total / PAGE_SIZE) - 1);

  if (loading) return <p>Loading history...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;
  if (items.length === 0) return <p>No predictions yet.</p>;

  return (
    <div>
      <h2>Scan history ({total})</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">Date</th>
            <th align="left">File</th>
            <th align="left">Result</th>
            <th align="right">Confidence</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{new Date(item.created_at).toLocaleString()}</td>
              <td>{item.filename}</td>
              <td>{item.predicted_class.replaceAll("_", " ")}</td>
              <td align="right">{item.confidence}%</td>
              <td align="right">
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 12 }}>
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span style={{ margin: "0 12px" }}>
          Page {page + 1} of {lastPage + 1}
        </span>
        <button disabled={page >= lastPage} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}