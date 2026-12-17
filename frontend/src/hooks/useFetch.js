import { useEffect, useState } from 'react';
import { getErrorMessage } from '../services/api.js';

// Loads data and tracks loading and error state. Old responses are ignored.
export default function useFetch(request, dependencies = []) {
  const [state, setState] = useState({ data: null, loading: true, error: '' });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    setState((previous) => ({ ...previous, loading: true, error: '' }));
    request()
      .then((data) => active && setState({ data, loading: false, error: '' }))
      .catch((error) => active && setState({ data: null, loading: false, error: getErrorMessage(error) }));
    return () => { active = false; };
  }, [...dependencies, version]);

  return { ...state, reload: () => setVersion((v) => v + 1) };
}
