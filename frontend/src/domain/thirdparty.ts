import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'thirdparty'
export const ENTITY = '三方脚本'
export const NAME = '三方脚本'
export const OPERATION_TERM = "确认三方"
export const FIELDS = ["脚本来源", "注入方式", "加载后果", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["脚本来源", "注入方式", "加载后果"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认三方": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

const VALID_INJECT_METHODS = ['script', 'iframe', 'xhr', 'fetch', 'image', 'link', 'inline', 'eval', 'dom']
const VALID_CONSEQUENCES = ['blocking', 'async', 'defer', 'timeout', 'error', 'none', 'monitored']

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const method = (values['注入方式'] || '').trim().toLowerCase()
  if (method && !VALID_INJECT_METHODS.includes(method)) {
    warnings.push(`注入方式应为${VALID_INJECT_METHODS.join(',')}之一`)
  }
  const consequence = (values['加载后果'] || '').trim().toLowerCase()
  if (consequence && !VALID_CONSEQUENCES.includes(consequence)) {
    warnings.push(`加载后果应为${VALID_CONSEQUENCES.join(',')}之一`)
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^THIR-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为THIR-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const source = (values['脚本来源'] || '').trim()
  if (source) {
    const scriptCosts = listRows('scriptcost')
    if (scriptCosts.length && source.includes('/') && !scriptCosts.some(row => String(row['脚本路径'] || '').includes(source))) {
      issues.push('该脚本来源在脚本开销模块中未找到')
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const sourceDist: Record<string, number> = {}
  const methodDist: Record<string, number> = {}
  const consequenceDist: Record<string, number> = {}
  for (const row of rows) {
    const s = String(row['脚本来源'] || '').replace(/^https?:\/\//, '').split('/')[0] || 'other'
    sourceDist[s] = (sourceDist[s] || 0) + 1
    methodDist[String(row['注入方式'] || 'other')] = (methodDist[String(row['注入方式'] || 'other')] || 0) + 1
    consequenceDist[String(row['加载后果'] || 'other')] = (consequenceDist[String(row['加载后果'] || 'other')] || 0) + 1
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  const blockingCount = rows.filter(row => String(row['加载后果'] || '').toLowerCase() === 'blocking').length
  return {
    confirmedThirdParties: confirmed,
    blockingScripts: blockingCount,
    blockingRatio: rows.length ? Math.round(blockingCount / rows.length * 100) : 0,
    uniqueSources: new Set(rows.map(row => String(row['脚本来源'] || ''))).size,
    sourceDistribution: sourceDist,
    methodDistribution: methodDist,
    consequenceDistribution: consequenceDist,
    thirdPartyRiskScore: calcThirdPartyRisk(rows),
  }
}

function calcThirdPartyRisk(rows: EntryRow[]): number {
  if (!rows.length) return 0
  const blockingCount = rows.filter(row => String(row['加载后果'] || '').toLowerCase() === 'blocking').length
  const evalInjected = rows.filter(row => String(row['注入方式'] || '').toLowerCase() === 'eval').length
  const riskRatio = (blockingCount * 3 + evalInjected * 5) / rows.length
  return Math.round(Math.min(100, riskRatio * 20))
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
    if (String(row['注入方式'] || '').toLowerCase() === 'eval') {
      anomalies.push({ rowId: Number(row.id), message: `来源${row['脚本来源']}使用eval注入，高风险` })
    }
  }
  return anomalies
}