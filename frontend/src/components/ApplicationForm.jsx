import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STATUSES } from '../utils/constants.js';
import { validateApplication } from '../utils/validation.js';
import { toInputDate, today } from '../utils/formatDate.js';
import { getErrorMessage } from '../services/api.js';

const FIELDS = [
  { name: 'companyName', label: 'Company name *', maxLength: 100 },
  { name: 'jobRole', label: 'Job role *', maxLength: 100 },
  { name: 'status', label: 'Status', options: STATUSES },
  { name: 'applicationDate', label: 'Application date *', type: 'date' },
  { name: 'interviewDate', label: 'Interview date', type: 'date' },
  { name: 'location', label: 'Location', maxLength: 100 },
  { name: 'recruiterEmail', label: 'Recruiter email', maxLength: 254 },
  { name: 'jobLink', label: 'Job link', maxLength: 2000 },
  { name: 'jobDescription', label: 'Job description', multiline: true, maxLength: 5000 },
  { name: 'notes', label: 'Notes', multiline: true, maxLength: 1000 },
];

function initialValues(application = {}) {
  const values = Object.fromEntries(FIELDS.map(({ name }) => [name, application[name] || '']));
  values.status = application.status || 'Applied';
  values.applicationDate = toInputDate(application.applicationDate) || today();
  values.interviewDate = toInputDate(application.interviewDate);
  return values;
}

export default function ApplicationForm({ application, onSave, submitLabel }) {
  const [values, setValues] = useState(() => initialValues(application));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleChange = ({ target }) => setValues({ ...values, [target.name]: target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateApplication(values);
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      const saved = await onSave(values);
      navigate(`/applications/${saved._id}`);
    } catch (error) {
      setErrors(error.response?.data?.errors || {});
      setMessage(getErrorMessage(error));
      setSaving(false);
    }
  };

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      {message && <p className="field-error wide" role="alert">{message}</p>}
      {FIELDS.map(({ name, label, options, multiline, ...rest }) => {
        const props = { name, value: values[name], onChange: handleChange, 'aria-invalid': !!errors[name], ...rest };
        return (
          <label key={name} className={multiline ? 'wide' : ''}>
            {label}
            {options ? <select {...props}>{options.map((o) => <option key={o}>{o}</option>)}</select>
              : multiline ? <textarea rows="4" {...props} />
              : <input {...props} />}
            {errors[name] && <span className="field-error">{errors[name]}</span>}
          </label>
        );
      })}
      <div className="actions wide">
        <button type="button" className="button" onClick={() => navigate(-1)}>Cancel</button>
        <button className="button primary" disabled={saving}>{saving ? 'Saving…' : submitLabel}</button>
      </div>
    </form>
  );
}
