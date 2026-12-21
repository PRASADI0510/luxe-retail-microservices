import { useCallback, useEffect, useState } from 'react'
import { api } from './api'
export function useList(resource) {
  const [state, setState] = useState({ rows: [], loading: true, error: '' })
  const reload = useCallback(() => api.list(resource)
    .then(rows => setState({ rows, loading: false, error: '' }))
    .catch(e => setState({ rows: [], loading: false, error: e.message })), [resource])
  useEffect(() => { reload() }, [reload])
  return { ...state, reload }
}
