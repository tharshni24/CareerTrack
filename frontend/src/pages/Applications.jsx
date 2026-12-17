import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import useDelete from '../hooks/useDelete.js';
import { getApplications } from '../services/applicationService.js';
import SearchFilterBar from '../components/SearchFilterBar.jsx';
import ApplicationTable from '../components/ApplicationTable.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Applications() {
  const [filters, setFilters] = useState({ search: '', status: '', sort: 'newest' });
  const { data, loading, error, reload } = useFetch(
    () => getApplications(filters), [filters.search, filters.status, filters.sort]
  );
  const remove = useDelete(reload);
  const filtered = filters.search || filters.status;

  return (
    <>
      <h1>Applications</h1>
      <SearchFilterBar filters={filters} onChange={setFilters} />
      {loading ? <Loader />
        : error ? <ErrorMessage message={error} onRetry={reload} />
        : data.length ? <ApplicationTable applications={data} onDelete={remove.ask} />
        : <EmptyState message={filtered ? 'No applications match your search or filter.' : 'No applications yet.'} />}
      {remove.target && <ConfirmDialog {...remove.dialogProps} />}
    </>
  );
}
