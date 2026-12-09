/**
 * 记录某次业务入口访问的加载结果，用于“浏览器返回失败访问”安全。
 *
 * 两层标记：
 * 1. history.state 上的标记：SPA 内返回（组件重挂载）时直接恢复失败态；
 * 2. sessionStorage 失败标记：整页跳走再返回导致文档重载时，
 *    vue-router 启动会重建 history.state，sessionStorage 标记仍然存在。
 *
 * 只有用户在原目标显式重试成功后才清除失败标记；失败的那次访问
 * 无论通过哪种方式返回，都不会自动变成可办理页面。
 */
const MARKER_KEY = 'perfDeskEntryVisit'
const FAILED_FLAG_PREFIX = 'perf-profile-desk:failed-entry:'

export interface EntryVisitMarker {
  key: string
  phase: 'error' | 'ready'
  at: number
}

interface HistoryStateWithMarker {
  [MARKER_KEY]?: EntryVisitMarker
  [key: string]: unknown
}

export function readEntryVisitMarker(key: string): EntryVisitMarker | null {
  if (typeof window === 'undefined' || !window.history) return null
  const state = window.history.state as HistoryStateWithMarker | null
  const marker = state?.[MARKER_KEY]
  if (marker && typeof marker === 'object' && marker.key === key) {
    return marker
  }
  return null
}

function writeHistoryMarker(key: string, phase: 'error' | 'ready'): void {
  if (typeof window === 'undefined' || !window.history) return
  try {
    const current = (window.history.state ?? {}) as HistoryStateWithMarker
    const next: HistoryStateWithMarker = {
      ...current,
      [MARKER_KEY]: { key, phase, at: Date.now() },
    }
    // 只合并标记字段，保留 vue-router 写入的 back/current/forward/position 等状态。
    window.history.replaceState(next, '')
  } catch {
    // 某些受限环境（如沙箱 iframe）禁止改 history.state；sessionStorage 标记仍生效。
  }
}

export function markEntryFailed(key: string): void {
  writeHistoryMarker(key, 'error')
  try {
    window.sessionStorage.setItem(`${FAILED_FLAG_PREFIX}${key}`, '1')
  } catch {
    /* storage 不可用时忽略 */
  }
}

export function markEntryReady(key: string): void {
  writeHistoryMarker(key, 'ready')
  try {
    window.sessionStorage.removeItem(`${FAILED_FLAG_PREFIX}${key}`)
  } catch {
    /* ignore */
  }
}

/**
 * 宿主挂载时是否应直接恢复失败面板：
 * - SPA 内返回（文档未重载、RouterView 重挂载）：history.state 上的错误标记还在；
 * - 整页返回导致文档重载：sessionStorage 标记仍在，且 Navigation Timing 表明
 *   本次文档是 back_forward 恢复（而不是全新直达或重试触发的 reload）。
 * 全新直达 / 显式重试后的重载都不会被拦截，会正常自动加载。
 */
export function shouldRestoreFailedVisit(key: string): boolean {
  if (readEntryVisitMarker(key)?.phase === 'error') return true
  try {
    if (window.sessionStorage.getItem(`${FAILED_FLAG_PREFIX}${key}`) !== '1') return false
    const nav = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined
    return nav?.type === 'back_forward'
  } catch {
    return false
  }
}
