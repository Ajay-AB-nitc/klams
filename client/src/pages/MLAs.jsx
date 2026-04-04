import { useEffect, useState } from "react";

export default function MLAs(){
  const [mlas, setMlas] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/mlas")
      .then(res => res.json())
      .then(data => setMlas(data));
  }, []);

  return (
    <div>
      <h1>MLAs</h1>
      {mlas.map(m => (
        <div key={m.id}>{m.name}</div>
      ))}
    </div>
  );
}
