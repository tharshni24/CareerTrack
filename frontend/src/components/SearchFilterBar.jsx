import { STATUSES } from '../utils/constants.js';

export default function SearchFilterBar({ filters, onChange }) {
  const update = (event) => onChange({ ...filters, [event.target.name]: event.target.value });

  return (
    <div className="filters">
      <input name="search" value={filters.search} onChange={update}
        placeholder="Search company or role" aria-label="Search company or role" />
      <select name="status" value={filters.status} onChange={update} aria-label="Filter by status">
        <option value="">All statuses</option>
        {STATUSES.map((status) => <option key={status}>{status}</option>)}
      </select>
      <select name="sort" value={filters.sort} onChange={update} aria-label="Sort by date">
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </div>
  );
}
