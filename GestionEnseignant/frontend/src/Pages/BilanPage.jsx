import { useEffect, useState } from "react";
import BilanChart from "../Components/BilanChart";

export default function BilanPage() {
  const [bilan, setBilan] = useState({});

  useEffect(() => {
    const eventSource = new EventSource("http://localhost:5000/api/bilan/stream");

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setBilan(data);
    };

    return () => eventSource.close();
  }, []);

  return (
    <div>
      <h2>Bilan</h2>
      <p>Total: {bilan.total}</p>
      <p>Min: {bilan.min}</p>
      <p>Max: {bilan.max}</p>

      <BilanChart bilan={bilan} />
    </div>
  );
}