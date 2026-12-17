import { useCallback, useEffect, useState } from 'react';
import { apiFetch } from './api.js';

export function useApi(path, { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(immediate);

  const load = useCallback(
    async (overridePath) => {
      setLoading(true);
      setError('');
      try {
        const res = await apiFetch(overridePath || path);
        setData(res.data);
        setMeta(res.meta || null);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    },
    [path]
  );

  useEffect(() => {
    if (immediate && path) load();
  }, [immediate, path, load]);

  return { data, meta, error, loading, reload: load, setData };
}
