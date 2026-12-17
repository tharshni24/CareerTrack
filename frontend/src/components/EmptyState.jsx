import { Link } from 'react-router-dom';

export default function EmptyState({ message }) {
  return (
    <div className="panel">
      <p>{message}</p>
      <Link className="button primary" to="/applications/new">Add application</Link>
    </div>
  );
}
