import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'report'
export const ENTITY = '性能报告'
export const NAME = '性能报告'
export const OPERATION_TERM = "发布报告"
export const FIELDS = ["报告标题", "覆盖版本", "生成时刻", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["报告标题", "覆盖版本", "生成时刻"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"发布报告": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const version = (values['覆盖版本'] || '').trim()
  if (version && !/^\d+\.\d+\.\d+$/.test(version)) {
    warnings.push('覆盖版本格式应为x.y.z')
  }
  const timestamp = (values['生成时刻'] || '').trim()
  if (timestamp && !/\d{4}-\d{2}-\d{2}/.test(timestamp)) {
    warnings.push('生成时刻格式应为YYYY-MM-DD')
  }
  const title = (values['报告标题'] || '').trim()
  if (title && title.length < 3) {
    warnings.push('报告标题至少3个字符')
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^REPO-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为REPO-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const version = (values['覆盖版本'] || '').trim()
  if (version) {
    const baselines = listRows('baseline')
    if (baselines.length && !baselines.some(row => String(row['基线版本'] || '').includes(version))) {
      issues.push(`覆盖版本"${version}"在性能基线模块中未找到`)
    }
    const profiles = listRows('profile')
    if (profiles.length && !profiles.some(row => String(row['生效版本'] || '').includes(version))) {
      issues.push(`覆盖版本"${version}"在剖析剖面模块中未找到`)
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const confirmed = rows.filter(row => row.status === '已确认').length
  const versions = new Set(rows.map(row => String(row['覆盖版本'] || ''))).size
  const publishDates: Record<string, number> = {}
  for (const row of rows) {
    const date = String(row['生成时刻'] || '').slice(0, 7)
    if (date) publishDates[date] = (publishDates[date] || 0) + 1
  }
  return {
    confirmedReports: confirmed,
    uniqueVersions: versions,  
    publishDates,
    reportHealthScore: calcReportHealth(rows),
  }
}

function calcReportHealth(rows: EntryRow[]): number {
  if (!rows.length) return 0
  const confirmed = rows.filter(row => row.status === '已确认').length
  const hasRecentReports = rows.some(row => {
    const date = String(row['生成时刻'] || '')
    const d = new Date(date)
    return !isNaN(d.getTime()) && Date.now() - d.getTime() < 30 * 86400000
  })
  return Math.round((confirmed / rows.length * 60 + (hasRecentReports ? 40 : 0)))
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
  const titles = new Map<string, number>()
  for (const row of rows) {
    const title = String(row['报告标题'] || '')
    titles.set(title, (titles.get(title) || 0) + 1)
  }
  for (const [title, count] of titles) {
    if (count > 1) anomalies.push({ rowId: 0, message: `报告标题"${title}"存在${count}份重复报告` })
  }
  return anomalies
}