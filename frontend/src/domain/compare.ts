import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'compare'
export const ENTITY = '对比分析'
export const NAME = '对比分析'
export const OPERATION_TERM = "生成对比"
export const FIELDS = ["基准剖面", "目标剖面", "差异比率", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["基准剖面", "目标剖面", "差异比率"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"生成对比": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const diffRatio = parseFloat((values['差异比率'] || '').trim())
  if (isNaN(diffRatio) || diffRatio < -100 || diffRatio > 1000) {
    warnings.push('差异比率应在-100%到1000%之间')
  }
  const baseProfile = (values['基准剖面'] || '').trim()
  const targetProfile = (values['目标剖面'] || '').trim()
  if (baseProfile && targetProfile && baseProfile === targetProfile) {
    warnings.push('基准剖面与目标剖面不能相同')
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^COMP-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为COMP-XXXX')
  }
  const compares = listRows(MODULE)
  if (registeredId && compares.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const baseProfile = (values['基准剖面'] || '').trim()
  if (baseProfile) {
    const profiles = listRows('profile')
    if (!profiles.some(row => String(row['剖面名称'] || '').includes(baseProfile))) {
      issues.push(`基准剖面"${baseProfile}"在剖析剖面模块中未找到`)
    }
  }
  const targetProfile = (values['目标剖面'] || '').trim()
  if (targetProfile) {
    const profiles = listRows('profile')
    if (!profiles.some(row => String(row['剖面名称'] || '').includes(targetProfile))) {
      issues.push(`目标剖面"${targetProfile}"在剖析剖面模块中未找到`)
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const confirmed = rows.filter(row => row.status === '已确认').length
  const ratios = rows.map(row => {
    const r = parseFloat(String(row['差异比率'] || '0'))
    return isNaN(r) ? 0 : r
  })
  const avgDiff = ratios.length ? ratios.reduce((a, b) => a + b, 0) / ratios.length : 0
  const improvements = ratios.filter(r => r > 0).length
  const degradations = ratios.filter(r => r < 0).length
  const uniqueBase = new Set(rows.map(row => String(row['基准剖面'] || ''))).size
  const uniqueTarget = new Set(rows.map(row => String(row['目标剖面'] || ''))).size
  return {
    confirmedComparisons: confirmed,
    avgDiffRatio: Math.round(avgDiff * 100) / 100,
    improvements,
    degradations,
    uniqueBase,
    uniqueTarget,
    correlationScore: calcCompareCorrelation(rows),
  }
}

function calcCompareCorrelation(rows: EntryRow[]): number {
  if (!rows.length) return 0
  const confirmed = rows.filter(row => row.status === '已确认').length
  const improvements = rows.filter(row => {
    const r = parseFloat(String(row['差异比率'] || '0'))
    return !isNaN(r) && r > 0
  }).length
  return Math.round((confirmed / rows.length * 50 + improvements / Math.max(rows.length, 1) * 50))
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
    const ratio = parseFloat(String(row['差异比率'] || '0'))
    if (!isNaN(ratio) && Math.abs(ratio) > 500) {
      anomalies.push({ rowId: Number(row.id), message: `对比分析${row['登记编号']}差异比率异常(${ratio}%)` })
    }
  }
  return anomalies
}