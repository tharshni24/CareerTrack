import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { getApplication, updateApplication } from '../services/applicationService.js';
import ApplicationForm from '../components/ApplicationForm.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function EditApplication() {
  const { id } = useParams();
  const { data, loading, error, reload } = useFetch(() => getApplication(id), [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  return (
    <>
      <h1>Edit application</h1>
      <ApplicationForm key={id} application={data} submitLabel="Save changes"
        onSave={(values) => updateApplication(id, values)} />
    </>
  );
}
