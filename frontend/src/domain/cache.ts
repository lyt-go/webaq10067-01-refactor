import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'cache'
export const ENTITY = '缓存策略'
export const NAME = '缓存策略'
export const OPERATION_TERM = "确认策略"
export const FIELDS = ["资源路径", "缓存命中", "过期策略", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["资源路径", "缓存命中", "过期策略"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认策略": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

const VALID_CACHE_RESULTS = ['hit', 'miss', 'partial', 'revalidated', 'stale', 'bypass']
const VALID_EXPIRY = ['max-age', 'no-cache', 'no-store', 'must-revalidate', 'immutable', 'public', 'private']

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const hitResult = (values['缓存命中'] || '').trim().toLowerCase()
  if (hitResult && !VALID_CACHE_RESULTS.includes(hitResult)) {
    warnings.push(`缓存命中应为${VALID_CACHE_RESULTS.join(',')}之一`)
  }
  const expiry = (values['过期策略'] || '').trim().toLowerCase()
  if (expiry && !VALID_EXPIRY.includes(expiry) && !/^\d+$/.test(expiry)) {
    warnings.push(`过期策略应为${VALID_EXPIRY.join(',')}或数字秒数`)
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^CACH-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为CACH-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const resourcePath = (values['资源路径'] || '').trim()
  if (resourcePath) {
    const waterfalls = listRows('waterfall')
    if (waterfalls.length && !waterfalls.some(row => String(row['资源路径'] || '').includes(resourcePath))) {
      issues.push('该资源路径在加载时序模块中未找到')
    }
    const fonts = listRows('font')
    if (fonts.length && fonts.some(row => String(row['字体名称'] || '').includes(resourcePath))) {
      issues.push('该资源路径在字体加载模块中已存在')
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const hitCount = rows.filter(row => String(row['缓存命中'] || '').toLowerCase() === 'hit').length
  const missCount = rows.filter(row => String(row['缓存命中'] || '').toLowerCase() === 'miss').length
  const confirmed = rows.filter(row => row.status === '已确认').length
  const hitRate = rows.length ? hitCount / rows.length : 0
  const uniqueResources = new Set(rows.map(row => String(row['资源路径'] || ''))).size
  const expiryDist: Record<string, number> = {}
  for (const row of rows) {
    const e = String(row['过期策略'] || 'unknown')
    expiryDist[e] = (expiryDist[e] || 0) + 1
  }
  return {
    hitRate: Math.round(hitRate * 10000) / 100,
    hitCount,
    missCount,
    confirmedPolicies: confirmed,
    uniqueResources,
    expiryDistribution: expiryDist,
    cacheEfficiencyScore: calcCacheEfficiency(hitRate, confirmed, rows.length),
  }
}

function calcCacheEfficiency(hitRate: number, confirmed: number, total: number): number {
  if (!total) return 0
  const statusScore = total ? confirmed / total * 40 : 0
  const hitScore = hitRate * 60
  return Math.round(Math.min(100, statusScore + hitScore))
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
    const hit = String(row['缓存命中'] || '').toLowerCase()
    if (hit && !VALID_CACHE_RESULTS.includes(hit)) {
      anomalies.push({ rowId: Number(row.id), message: `缓存命中的值"${hit}"无效` })
    }
  }
  return anomalies
}