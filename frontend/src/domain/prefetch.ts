import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'prefetch'
export const ENTITY = '预加载项'
export const NAME = '预加载项'
export const OPERATION_TERM = "确认预载"
export const FIELDS = ["目标路径", "预载策略", "触发时机", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["目标路径", "预载策略", "触发时机"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认预载": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

const VALID_STRATEGIES = ['preload', 'prefetch', 'preconnect', 'dns-prefetch', 'prerender']
const VALID_TRIGGERS = ['viewport', 'hover', 'click', 'idle', 'immediate', 'load', 'scroll', 'custom']

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const strategy = (values['预载策略'] || '').trim().toLowerCase()
  if (strategy && !VALID_STRATEGIES.includes(strategy)) {
    warnings.push(`预载策略应为${VALID_STRATEGIES.join(',')}之一`)
  }
  const trigger = (values['触发时机'] || '').trim().toLowerCase()
  if (trigger && !VALID_TRIGGERS.includes(trigger)) {
    warnings.push(`触发时机应为${VALID_TRIGGERS.join(',')}之一`)
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^PREF-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为PREF-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const targetPath = (values['目标路径'] || '').trim()
  if (targetPath) {
    const waterfalls = listRows('waterfall')
    if (waterfalls.length && !waterfalls.some(row => String(row['资源路径'] || '').includes(targetPath))) {
      issues.push('该目标路径在加载时序中未找到')
    }
    const images = listRows('image')
    if (images.length && images.some(row => String(row['图片路径'] || '').includes(targetPath))) {
      issues.push('该目标路径已在图片加载模块中存在')
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const strategyDist: Record<string, number> = {}
  const triggerDist: Record<string, number> = {}
  for (const row of rows) {
    const s = String(row['预载策略'] || 'other')
    const t = String(row['触发时机'] || 'other')
    strategyDist[s] = (strategyDist[s] || 0) + 1
    triggerDist[t] = (triggerDist[t] || 0) + 1
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  const preloadCount = rows.filter(row => String(row['预载策略'] || '').toLowerCase() === 'preload').length
  return {
    confirmedPrefetches: confirmed,
    strategyDistribution: strategyDist,
    triggerDistribution: triggerDist,
    preloadRatio: rows.length ? Math.round(preloadCount / rows.length * 100) : 0,
    uniquePaths: new Set(rows.map(row => String(row['目标路径'] || ''))).size,
    prefetchCoverage: calcPrefetchCoverage(rows),
  }
}

function calcPrefetchCoverage(rows: EntryRow[]): number {
  if (!rows.length) return 0
  const confirmed = rows.filter(row => row.status === '已确认').length
  const preloadRatio = rows.filter(row => String(row['预载策略'] || '').toLowerCase() === 'preload').length / rows.length
  return Math.round((confirmed / rows.length * 40 + preloadRatio * 60) * 100) / 100
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}聚合快照`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
    aggregations: aggregations(rows),
  }
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function detectAnomalies(rows: EntryRow[]): { rowId: number; message: string }[] {
  const anomalies: { rowId: number; message: string }[] = []
  for (const row of rows) {
    const strategy = String(row['预载策略'] || '').toLowerCase()
    if (strategy && !VALID_STRATEGIES.includes(strategy)) {
      anomalies.push({ rowId: Number(row.id), message: `预载策略"${strategy}"无效` })
    }
  }
  return anomalies
}