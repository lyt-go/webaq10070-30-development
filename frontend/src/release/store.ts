import { seedReleaseState } from './seed'
import type { ReleaseState } from './types'

// 公开发布确认的数据独立于工作台条目，单独持久化，避免与 build-trace-desk:entries 混淆。
const STORAGE_KEY = 'build-trace-desk:release-state'

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function readStorage(): ReleaseState {
  const fallback = seedReleaseState()
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallback
  }
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
  }
  try {
    const parsed = JSON.parse(raw) as ReleaseState
    // 以种子为底，保证后续新增的冻结构建等集合始终存在
    return { ...fallback, ...parsed }
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
  }
}

let cache: ReleaseState | null = null

export function releaseState(): ReleaseState {
  if (cache === null) {
    cache = readStorage()
  }
  return cache
}

export function saveReleaseState(next: ReleaseState): ReleaseState {
  cache = next
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }
  return next
}

export function updateReleaseState(mutate: (draft: ReleaseState) => void): ReleaseState {
  const next = clone(releaseState())
  mutate(next)
  return saveReleaseState(next)
}

export function resetReleaseState(): ReleaseState {
  cache = null
  const fresh = seedReleaseState()
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh))
  }
  cache = fresh
  return fresh
}

export function releaseStorageKey(): string {
  return STORAGE_KEY
}
