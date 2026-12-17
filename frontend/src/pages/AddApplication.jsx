import ApplicationForm from '../components/ApplicationForm.jsx';
import { createApplication } from '../services/applicationService.js';

export default function AddApplication() {
  return (
    <>
      <h1>Add application</h1>
      <ApplicationForm onSave={createApplication} submitLabel="Add application" />
    </>
  );
}
