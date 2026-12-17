import { useState } from 'react';
import { deleteApplication } from '../services/applicationService.js';
import { getErrorMessage } from '../services/api.js';

export default function useDelete(onDeleted) {
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const cancel = () => { setTarget(null); setError(''); };
  const confirm = async () => {
    setBusy(true);
    try {
      await deleteApplication(target._id);
      cancel();
      onDeleted();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return { target, ask: setTarget, dialogProps: { application: target, busy, error, onConfirm: confirm, onCancel: cancel } };
}
