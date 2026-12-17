import { Link } from 'react-router-dom';

export default function NotFound() {
  return <div className="panel"><p>Page not found.</p><Link to="/">Go to dashboard</Link></div>;
}
