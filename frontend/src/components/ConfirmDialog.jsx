import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ application, busy, error, onConfirm, onCancel }) {
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);

  return (
    <dialog ref={dialog} onCancel={onCancel}>
      <h2>Delete application?</h2>
      <p>{application.companyName}, {application.jobRole}. This cannot be undone.</p>
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="actions">
        <button className="button" onClick={onCancel} disabled={busy}>Cancel</button>
        <button className="button delete" onClick={onConfirm} disabled={busy}>
          {busy ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </dialog>
  );
}
