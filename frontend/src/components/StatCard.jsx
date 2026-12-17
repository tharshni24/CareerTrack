export default function StatCard({ label, value }) {
  return (
    <div className={`stat ${label}`}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
