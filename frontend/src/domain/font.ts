import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'font'
export const ENTITY = '字体加载'
export const NAME = '字体加载'
export const OPERATION_TERM = "确认字体"
export const FIELDS = ["字体名称", "文件格式", "加载耗时", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["字体名称", "文件格式", "加载耗时"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认字体": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

const VALID_FORMATS = ['woff2', 'woff', 'ttf', 'otf', 'eot', 'svg']

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const format = (values['文件格式'] || '').trim().toLowerCase()
  if (format && !VALID_FORMATS.includes(format)) {
    warnings.push(`文件格式应为${VALID_FORMATS.join(',')}之一`)
  }
  const cost = parseInt((values['加载耗时'] || '').trim(), 10)
  if (isNaN(cost) || cost < 0) warnings.push('加载耗时必须为非负整数')
  if (!isNaN(cost) && cost > 5000) warnings.push('字体加载耗时超过5秒，可能影响渲染')
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^FONT-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为FONT-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const fontName = (values['字体名称'] || '').trim()
  if (fontName) {
    const caches = listRows('cache')
    if (caches.length && !caches.some(row => String(row['资源路径'] || '').includes(fontName))) {
      issues.push(`字体"${fontName}"在缓存策略模块中未找到`)
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  let totalCost = 0
  const formatDist: Record<string, number> = {}
  for (const row of rows) {
    const cost = parseInt(String(row['加载耗时'] || '0'), 10)
    totalCost += isNaN(cost) ? 0 : cost
    const fmt = String(row['文件格式'] || 'unknown')
    formatDist[fmt] = (formatDist[fmt] || 0) + 1
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  const slowFonts = rows.filter(row => {
    const cost = parseInt(String(row['加载耗时'] || '0'), 10)
    return !isNaN(cost) && cost > 3000
  }).length
  return {
    totalLoadMs: totalCost,
    avgLoadMs: rows.length ? Math.round(totalCost / rows.length) : 0,
    confirmedFonts: confirmed,
    slowFonts,
    formatDistribution: formatDist,
    uniqueFonts: new Set(rows.map(row => String(row['字体名称'] || ''))).size,
    fontLoadScore: calcFontLoadScore(rows),
  }
}

function calcFontLoadScore(rows: EntryRow[]): number {
  if (!rows.length) return 0
  let totalCost = 0
  for (const row of rows) {
    const cost = parseInt(String(row['加载耗时'] || '0'), 10)
    totalCost += isNaN(cost) ? 0 : cost
  }
  const avgCost = totalCost / rows.length
  return Math.round(Math.max(0, 100 - avgCost / 10))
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
    const cost = parseInt(String(row['加载耗时'] || '0'), 10)
    if (!isNaN(cost) && cost > 10000) {
      anomalies.push({ rowId: Number(row.id), message: `字体${row['字体名称']}加载耗时超过10秒` })
    }
    const format = String(row['文件格式'] || '').toLowerCase()
    if (format === 'ttf') {
      anomalies.push({ rowId: Number(row.id), message: `字体${row['字体名称']}使用TTF格式，建议升级为WOFF2` })
    }
  }
  return anomalies
}