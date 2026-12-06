
import { useEffect, useState } from 'react'

// Compare subscription dependencies.
function sameDeps(previous, current) {
  return (
    previous.length === current.length &&
    previous.every((value, index) => value === current[index])
  )
}

// One hook for any "subscribeTo…" service function.
// deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  const [result, setResult] = useState(() => ({
    deps,
    data: initial,
    loading: true,
    error: null,
  }))

  const hasValidDeps = deps.every((value) => value != null)
  const isCurrent = sameDeps(result.deps, deps)

  useEffect(() => {
    if (!hasValidDeps) return

    const unsubscribe = subscribe(
      ...deps,
      (value) => {
        setResult({
          deps,
          data: value,
          loading: false,
          error: null,
        })
      },
      (err) => {
        setResult({
          deps,
          data: initial,
          loading: false,
          error: err.message,
        })
      }
    )

    return unsubscribe

    // Dependencies are supplied by each useSubscription caller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscribe, ...deps])

  return {
    data: hasValidDeps
      ? isCurrent
        ? result.data
        : initial
      : initial,
    loading: hasValidDeps
      ? !isCurrent || result.loading
      : false,
    error: isCurrent ? result.error : null,
  }
}
