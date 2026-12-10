import { useCallback, useEffect, useState } from 'react'

// 이 브라우저에만 저장되는 개인 설정 (STEP 5에서 Supabase로 이전 예정)
function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* 저장 실패는 무시 */
  }
}

const FAV_KEY = 'ssam.favorites' // { [programId]: boolean }
const RECENT_KEY = 'ssam.recent' // programId[] (최신순)
const RECENT_MAX = 8

export function useFavorites(defaults: Record<string, boolean>) {
  const [overrides, setOverrides] = useState<Record<string, boolean>>(() => read(FAV_KEY, {}))
  useEffect(() => write(FAV_KEY, overrides), [overrides])

  const isFavorite = useCallback(
    (id: string) => overrides[id] ?? defaults[id] ?? false,
    [overrides, defaults],
  )
  const toggle = useCallback(
    (id: string) => setOverrides((o) => ({ ...o, [id]: !(o[id] ?? defaults[id] ?? false) })),
    [defaults],
  )
  return { isFavorite, toggle }
}

export function useRecent() {
  const [recent, setRecent] = useState<string[]>(() => read(RECENT_KEY, []))
  useEffect(() => write(RECENT_KEY, recent), [recent])

  const push = useCallback(
    (id: string) => setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, RECENT_MAX)),
    [],
  )
  return { recent, push }
}
