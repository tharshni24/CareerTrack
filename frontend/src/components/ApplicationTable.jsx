import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';
import { formatDate } from '../utils/formatDate.js';

export default function ApplicationTable({ applications, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Company</th><th>Role</th><th>Applied on</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {applications.map((item) => (
            <tr key={item._id}>
              <td><Link to={`/applications/${item._id}`}>{item.companyName}</Link></td>
              <td>{item.jobRole}</td>
              <td>{formatDate(item.applicationDate)}</td>
              <td><StatusBadge status={item.status} /></td>
              <td className="actions">
                <Link to={`/applications/${item._id}/edit`}>Edit</Link>
                {onDelete && <button className="link danger" onClick={() => onDelete(item)}>Delete</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
