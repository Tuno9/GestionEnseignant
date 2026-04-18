import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function BilanChart({ bilan }) {
  const data = [
    { name: "Total", value: Number(bilan.total) },
    { name: "Min", value: Number(bilan.min) },
    { name: "Max", value: Number(bilan.max) }
  ];

  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
}