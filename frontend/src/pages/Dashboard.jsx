import useFetch from '../hooks/useFetch.js';
import { getStats } from '../services/applicationService.js';
import StatCard from '../components/StatCard.jsx';
import ApplicationTable from '../components/ApplicationTable.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Dashboard() {
  const { data, loading, error, reload } = useFetch(getStats);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats">
        <StatCard label="Total" value={data.total} />
        {Object.entries(data.byStatus).map(([status, count]) => <StatCard key={status} label={status} value={count} />)}
      </div>
      <h2>Recent applications</h2>
      {data.recent.length
        ? <ApplicationTable applications={data.recent} />
        : <EmptyState message="No applications yet. Add your first one to start tracking." />}
    </>
  );
}
