import { Link, useNavigate, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import useDelete from '../hooks/useDelete.js';
import { getApplication } from '../services/applicationService.js';
import StatusBadge from '../components/StatusBadge.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { formatDate } from '../utils/formatDate.js';

export default function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useFetch(() => getApplication(id), [id]);
  const remove = useDelete(() => navigate('/applications'));

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const rows = [
    ['Applied on', formatDate(data.applicationDate)],
    ['Interview date', formatDate(data.interviewDate)],
    ['Location', data.location],
    ['Recruiter email', data.recruiterEmail],
    ['Job link', data.jobLink && <a href={data.jobLink} target="_blank" rel="noreferrer">{data.jobLink}</a>],
    ['Job description', data.jobDescription],
    ['Notes', data.notes],
  ];

  return (
    <>
      <h1>{data.companyName}</h1>
      <p>{data.jobRole} <StatusBadge status={data.status} /></p>
      <dl className="panel">
        {rows.map(([term, value]) => (
          <div key={term}><dt>{term}</dt><dd>{value || 'Not provided'}</dd></div>
        ))}
      </dl>
      <div className="actions">
        <Link className="button primary" to={`/applications/${id}/edit`}>Edit</Link>
        <button className="button delete" onClick={() => remove.ask(data)}>Delete</button>
      </div>
      {remove.target && <ConfirmDialog {...remove.dialogProps} />}
    </>
  );
}
